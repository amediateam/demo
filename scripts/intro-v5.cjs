const { chromium, firefox, webkit } = require('playwright');
const { AxeBuilder } = require('@axe-core/playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const base='http://127.0.0.1:3000/';
const dir='evidence-v5';
fs.mkdirSync(dir,{recursive:true});
const report=[];
let failed=false;
function recordFailure(name,scope,error){failed=true;report.push({name,scope,status:'FAIL',error:String(error)});console.error(name,scope,error);}
const close=(a,b,t=.015)=>Math.abs(a-b)<=t;
(async()=>{
  for(const [name,engine] of Object.entries({chromium,firefox,webkit})){
    const browser=await engine.launch({headless:true});
    try {
      for(const viewport of [{width:320,height:568},{width:390,height:667},{width:430,height:932}]){
        const context=await browser.newContext({viewport,reducedMotion:'reduce',deviceScaleFactor:1});
        const page=await context.newPage();
        try {
        const errors=[];page.on('pageerror',e=>errors.push(e.message));
        await page.goto(base);await page.locator('.product-photo').evaluateAll(imgs=>Promise.all(imgs.map(i=>i.decode())));
        const langs=[];
        for(const lang of ['UZ','RU']){
          await page.getByRole('button',{name:lang,exact:true}).click();
          await page.waitForFunction(l=>document.documentElement.lang===l,lang.toLowerCase());
          const geometry=await page.evaluate(()=>{
            const rect=s=>{const {x,y,width,height}=document.querySelector(s).getBoundingClientRect();return {x,y,width,height};};
            const cta=rect('.actions .primary'), photo=rect('.creative-image'), order=rect('.sale-card');
            const overlap=Math.max(0,Math.min(photo.x+photo.width,order.x+order.width)-Math.max(photo.x,order.x))*Math.max(0,Math.min(photo.y+photo.height,order.y+order.height)-Math.max(photo.y,order.y));
            return {cta,photo,order,overlap,scrollWidth:document.documentElement.scrollWidth,innerWidth,innerHeight,photoSources:[...document.querySelectorAll('.product-photo')].map(x=>x.currentSrc)};
          });
          assert(geometry.scrollWidth<=geometry.innerWidth,JSON.stringify(geometry));
          assert(geometry.cta.y>=0&&geometry.cta.y+geometry.cta.height<=geometry.innerHeight+1,JSON.stringify({name,viewport,lang,geometry}));
          assert(geometry.cta.height>=44);
          assert.equal(geometry.photoSources[0],geometry.photoSources[1]);
          if(viewport.height<=700)assert(geometry.overlap<1,JSON.stringify({name,viewport,lang,geometry}));
          const axe=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
          langs.push({lang,geometry,axeViolations:axe.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.target)}))});
          await page.screenshot({path:dir+'/'+name+'-'+viewport.width+'x'+viewport.height+'-'+lang+'.png',fullPage:true});
          assert.equal(axe.violations.length,0,JSON.stringify({name,viewport,lang,violations:langs.at(-1).axeViolations}));
        }
        await page.locator('.actions .primary').focus();
        await page.keyboard.press('Enter');
        await page.getByRole('heading',{name:'Что продаём?'}).waitFor();
        await page.waitForFunction(()=>document.activeElement?.tagName==='H1');
        const entryAxe=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
        assert.equal(entryAxe.violations.length,0,JSON.stringify(entryAxe.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)}))));
        await page.locator('#product-url').fill('https://example.com/product');
        await page.getByRole('button',{name:/Подтвердить/}).click();
        assert.equal(await page.getByRole('status').textContent(),'Ссылка принята');
        await page.getByRole('button',{name:/Назад/}).click();
        await page.getByRole('heading',{name:/Товар ваш/}).waitFor();
        assert.deepEqual(errors,[]);
        report.push({name,viewport,langs,status:'PASS',checks:['two languages','no horizontal overflow','CTA above fold','CTA target','same product source','compact photo/order separation where applicable','axe intro UZ/RU','keyboard CTA','heading focus','axe entry RU','valid URL','back','no pageerror']});
        } catch(error){recordFailure(name,JSON.stringify(viewport),error);await page.screenshot({path:dir+'/'+name+'-'+viewport.width+'x'+viewport.height+'-failure.png',fullPage:true}).catch(()=>{});} finally {await context.close();}
      }
      const page=await browser.newPage({viewport:{width:390,height:844},reducedMotion:'no-preference'});
      try {
      await page.goto(base);await page.locator('.product-photo').evaluateAll(imgs=>Promise.all(imgs.map(i=>i.decode())));
      await page.getByRole('button',{name:/Animatsiyani qayta/}).click();
      const samples=await page.evaluate(()=>{
        const hero=document.querySelector('.hero'), cards=['source-card','creative-card','sale-card'].map(c=>document.querySelector('.'+c));
        const animations=hero.getAnimations({subtree:true});animations.forEach(a=>a.pause());
        const rows=[];
        for(let ms=0;ms<=3600;ms+=50){
          animations.forEach(a=>a.currentTime=ms);
          rows.push({ms,cards:cards.map(el=>{const r=el.getBoundingClientRect();return {opacity:Number(getComputedStyle(el).opacity),x:r.x,y:r.y,w:r.width,h:r.height};})});
        }
        return rows;
      });
      assert(samples.length===73);assert(samples.every(s=>s.cards.every(c=>Object.values(c).every(Number.isFinite))));
      assert(samples[12].cards[0].opacity>.9&&samples[12].cards[1].opacity<.1);
      assert(samples[42].cards[1].opacity>.9&&samples[42].cards[2].opacity<.1);
      assert(samples.at(-1).cards.every(c=>c.opacity>.9));
      let maxDelta=0,maxPositionDelta=0;
      for(let i=1;i<samples.length;i++)for(let j=0;j<3;j++){
        const a=samples[i-1].cards[j],b=samples[i].cards[j];
        maxDelta=Math.max(maxDelta,Math.abs(a.opacity-b.opacity));
        if(a.opacity>.1&&b.opacity>.1)maxPositionDelta=Math.max(maxPositionDelta,Math.hypot(a.x-b.x,a.y-b.y));
      }
      assert(maxDelta<=.65,JSON.stringify({name,maxDelta}));
      assert(maxPositionDelta<=45,JSON.stringify({name,maxPositionDelta}));
      await page.screenshot({path:dir+'/'+name+'-motion-final.png'});
      await page.getByRole('button',{name:/Animatsiyani qayta/}).click();
      const replay=page.locator('.replay');
      await replay.evaluate(el=>el.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,pointerType:'touch',pointerId:1,isPrimary:true,button:0})));
      await page.waitForFunction(()=>parseFloat(getComputedStyle(document.querySelector('.replay')).scale)<.98);
      await replay.evaluate(el=>el.dispatchEvent(new PointerEvent('pointerup',{bubbles:true,pointerType:'touch',pointerId:1,isPrimary:true,button:0})));
      const spring=await replay.evaluate(el=>{const a=el.getAnimations().find(a=>a.effect.getTiming().duration===480);return a? a.effect.getKeyframes().map(f=>Number(f.scale)):[];});
      assert(spring.length===33&&Math.max(...spring)>1&&close(spring.at(-1),1));
      await page.emulateMedia({reducedMotion:'reduce'});
      await page.waitForFunction(()=>document.querySelector('.replay').getAnimations().length===0);
      assert.equal(await replay.getAttribute('data-pressed'),null);
      report.push({name,scope:'motion',status:'PASS',samples,maxDelta,maxPositionDelta,spring,checks:['73 samples','finite geometry','source phase','creative phase','final phase','opacity continuity','visible position continuity','spring overshoot','live reduced motion cleanup']});
      }catch(error){recordFailure(name,'motion',error);await page.screenshot({path:dir+'/'+name+'-motion-failure.png'}).catch(()=>{});}finally{await page.close();}
    } finally {await browser.close();fs.writeFileSync(dir+'/cross-browser.json',JSON.stringify(report,null,2));}
  }
  if(failed)process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=1});
