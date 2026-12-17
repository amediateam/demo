const { chromium, firefox, webkit }=require('playwright');
const { AxeBuilder }=require('@axe-core/playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const dir='evidence-product';fs.mkdirSync(dir,{recursive:true});
const results=[];let failed=false;
const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAIAAABvFaqvAAAAIklEQVR4nGNcvC+egRqAiSqmjBo0atCoQaMGjRo0ahBFAACikAHwPiiE3gAAAABJRU5ErkJggg==','base64');
const base='http://127.0.0.1:3000/';
(async()=>{
 for(const [name,engine] of Object.entries({chromium,firefox,webkit})){
  const browser=await engine.launch({headless:true});
  for(const viewport of [{width:320,height:568},{width:390,height:844},{width:768,height:844}]){
   const ctx=await browser.newContext({viewport,reducedMotion:'reduce'});
   const page=await ctx.newPage();const checks=[];const errors=[];const external=[];
   page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(/^https?:/.test(r.url())&&!r.url().startsWith(base))external.push(r.url());});
   const gate=(label,value)=>{assert(value,label);checks.push(label);};
   const status=()=>page.getByRole('status').textContent();
   const enter=async()=>{await page.locator('.actions .primary').click();await page.locator('[data-screen="add-product"]').waitFor();await page.locator('[data-storage="saved"]').waitFor();};
   const snapshot=(suffix)=>page.screenshot({path:dir+'/'+name+'-'+viewport.width+'-'+suffix+'.png',fullPage:true});
   const axe=async(label)=>{const a=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();assert.equal(a.violations.length,0,JSON.stringify(a.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)}))));checks.push(label);};
   const waitStatus=async(value)=>{await page.waitForFunction(v=>document.querySelector('[role=status]')?.textContent===v,value);};
   try{
    await page.goto(base);await enter();
    gate('UZ heading',await page.getByRole('heading',{name:'Nima sotamiz?'}).isVisible());
    await axe('UZ axe');await snapshot('uz-empty');
    await page.getByRole('button',{name:'RU',exact:true}).click();
    gate('RU heading',await page.getByRole('heading',{name:'Что продаём?'}).isVisible());
    gate('no horizontal overflow',await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    await axe('RU axe');await snapshot('ru-empty');
    await page.getByRole('button',{name:'Продолжить',exact:true}).click();
    gate('empty rejected',(await status())==='Добавьте фото или ссылку');
    const file=page.locator('input[type=file]');
    await page.getByRole('button',{name:'Камера',exact:true}).click();
    gate('camera capture attribute',(await file.getAttribute('capture'))==='environment');
    await page.getByRole('button',{name:'Галерея',exact:true}).click();
    gate('gallery clears capture',(await file.getAttribute('capture'))===null);
    await file.setInputFiles({name:'bad.txt',mimeType:'text/plain',buffer:Buffer.from('bad')});await waitStatus('Выберите файл JPG, PNG или WebP');checks.push('MIME rejection');
    await file.setInputFiles({name:'large.png',mimeType:'image/png',buffer:Buffer.alloc(10*1024*1024+1)});await waitStatus('Размер файла не должен превышать 10 МБ');checks.push('size rejection');
    await file.setInputFiles({name:'broken.png',mimeType:'image/png',buffer:Buffer.from('bad')});await waitStatus('Не удалось открыть изображение');checks.push('decode rejection');
    await file.setInputFiles({name:'sample.png',mimeType:'image/png',buffer:png});await waitStatus('Фото выбрано');
    gate('image decoded',await page.locator('.upload img').evaluate(async e=>{await e.decode();return e.naturalWidth>0;}));
    await snapshot('ru-preview');
    await page.getByRole('button',{name:'Удалить',exact:true}).click();gate('remove preview',await page.locator('.upload img').count()===0);
    await page.locator('.product-drop').evaluate((el,base64)=>{const bytes=Uint8Array.from(atob(base64),c=>c.charCodeAt(0));const dt=new DataTransfer();dt.items.add(new File([bytes],'dropped.png',{type:'image/png'}));el.dispatchEvent(new DragEvent('drop',{bubbles:true,cancelable:true,dataTransfer:dt}));},png.toString('base64'));
    await waitStatus('Фото выбрано');gate('drag and drop',await page.locator('.file-name').textContent()==='dropped.png');
    const url=page.locator('#product-url');
    await url.fill('javascript:alert(1)');await page.getByRole('button',{name:'Подтвердить'}).click();gate('unsafe scheme rejected',(await status())==='Введите корректную ссылку');
    await url.fill('https://user:pass@example.com');await page.getByRole('button',{name:'Подтвердить'}).click();gate('credentials rejected',(await status())==='Введите корректную ссылку');
    await url.fill('https://example.com/product');await page.getByRole('button',{name:'Подтвердить'}).click();gate('valid URL accepted',(await status())==='Ссылка принята');
    await page.locator('[data-storage="saved"]').waitFor();
    await page.reload();await enter();
    gate('draft URL restored',await page.locator('#product-url').inputValue()==='https://example.com/product');
    gate('draft photo restored',await page.locator('.file-name').textContent()==='dropped.png');
    await page.getByRole('button',{name:'RU',exact:true}).click();
    await page.getByRole('button',{name:'Продолжить',exact:true}).click();
    await page.locator('[data-screen="editor"]').waitFor();
    gate('editor handoff',await page.getByRole('heading',{name:'Проверьте товар'}).isVisible());
    await page.waitForFunction(()=>document.activeElement?.tagName==='H1');checks.push('editor focus');
    gate('editor preserves source',await page.locator('.editor-source span').textContent()==='https://example.com/product');
    gate('editor preserves photo',await page.locator('.editor-photo img').count()===1);
    gate('no fake AI',await page.getByText('AI не подключён. Заполните данные вручную.').isVisible());
    await page.locator('#draft-name').fill('Demo product');
    await page.locator('#draft-description').fill('Manual description');
    await page.locator('#draft-price').fill('249000');
    await page.locator('[data-storage="saved"]').waitFor();
    await axe('editor axe');await snapshot('ru-editor');
    await page.getByRole('button',{name:/Назад/}).click();
    await page.getByRole('button',{name:'Продолжить',exact:true}).click();
    gate('manual editor draft preserved',await page.locator('#draft-name').inputValue()==='Demo product');
    await page.getByRole('button',{name:/Назад/}).click();
    await page.getByRole('button',{name:'Очистить черновик'}).click();
    await page.locator('[data-storage="saved"]').waitFor();
    await page.reload();await enter();
    gate('cleared draft stays empty',await page.locator('#product-url').inputValue()===''&&await page.locator('.upload img').count()===0);
    await page.locator('#product-url').fill('https://example.com/link-only');
    await page.getByRole('button',{name:'Davom etish',exact:true}).click();
    await page.locator('[data-screen="editor"]').waitFor();
    gate('URL-only handoff',await page.locator('.editor-source span').textContent()==='https://example.com/link-only'&&await page.locator('.editor-photo').count()===0);
    gate('no runtime errors',errors.length===0);gate('no external requests',external.length===0);
    results.push({name,viewport,status:'PASS',checks});
   }catch(e){failed=true;results.push({name,viewport,status:'FAIL',checks,error:String(e)});console.error(name,viewport,e);await snapshot('failure').catch(()=>{});}
   finally{await ctx.close();fs.writeFileSync(dir+'/qa.json',JSON.stringify(results,null,2));}
  }
  await browser.close();
 }
 if(failed)process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=1});
