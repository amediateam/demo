"use client";

import {useEffect,useRef,useState,type ButtonHTMLAttributes,type ChangeEvent,type DragEvent,type RefObject,type ComponentType} from "react";

import Promote from "./promote";
import Landing from "./landing";
import Dashboard from "./dashboard";
import {dashboardDefaults,type DashboardDraft} from "./dashboard-model";
import {checkoutDefaults,type CheckoutDraft} from "./checkout-plan";
import {campaignDefaults,type CampaignDraft} from "./campaign-plan";
import CreativeStudio,{type CreativeKind,type CreativeRatio} from "./creative-studio";

type Lang="uz"|"ru";
type Draft={photo:string;filename:string;url:string;title:string;description:string;price:string;cost:string;stock:string;creativeKind:string;creativeRatio:string;creativeConfirmed:string}&CampaignDraft&CheckoutDraft&DashboardDraft;
const empty:Draft={photo:"",filename:"",url:"",title:"",description:"",price:"",cost:"",stock:"available",creativeKind:"product",creativeRatio:"1:1",creativeConfirmed:"no",...campaignDefaults,...checkoutDefaults,...dashboardDefaults};
const MAX=10*1024*1024;
const accepted=["image/jpeg","image/png","image/webp"];
const text={
 uz:{back:"Orqaga",step:"01 / 06",title:"Nima sotamiz?",desc:"Mahsulot rasmini yoki havolasini qo‘shing.",gallery:"Galereya",camera:"Kamera",upload:"Rasm yuklash",drop:"Rasmni shu yerga tashlang",formats:"JPG, PNG, WebP · 10 MB gacha",remove:"O‘chirish",change:"Almashtirish",or:"yoki",url:"Mahsulot havolasi",confirm:"Tasdiqlash",next:"Davom etish",ready:"Rasm tanlandi",valid:"Havola qabul qilindi",invalid:"To‘g‘ri havola kiriting",type:"JPG, PNG yoki WebP faylini tanlang",size:"Fayl 10 MB dan oshmasligi kerak",decode:"Rasmni ochib bo‘lmadi",required:"Rasm yoki havola qo‘shing",hint:"Prototip: AI va to‘lovlar ulanmagan.",saved:"Qoralama qurilmada saqlandi",saving:"Saqlanmoqda…",storage:"Qoralama faqat shu seansda mavjud",clear:"Qoralamani tozalash",editor:"Mahsulotni tekshiring",editorHint:"AI ulanmagan. Ma’lumotlarni qo‘lda kiriting.",name:"Mahsulot nomi",description:"Tavsif",price:"Narx (so‘m)",source:"Mahsulot manbasi",free:"Birinchi mahsulot — obunasiz",fee:"Sotuvdan komissiya olinadi",loading:"Rasm tekshirilmoqda…",cost:"Tannarx (so‘m, ixtiyoriy)",stock:"Mavjudligi",available:"Sotuvda bor",unavailable:"Sotuvda yo‘q",profit:"Yalpi foyda",margin:"Marja",profitHint:"Komissiya va reklama xarajatlarisiz",profitMissing:"Foydani hisoblash uchun narx va tannarxni kiriting",review:"Mahsulotni saqlash",nameError:"Mahsulot nomini kiriting",priceError:"Narx noldan katta bo‘lishi kerak",reviewed:"Ma’lumotlar tekshirildi. Keyingi bosqich — reklama materiallari (hali ulanmagan).",manual:"Qo‘lda tahrirlash",negative:"Tannarx narxdan yuqori",details:"Mahsulot haqida",economics:"Narx va foyda",currency:"UZS",costError:"Tannarx manfiy bo‘lmagan butun son bo‘lishi kerak",priceFormat:"Narx musbat butun son bo‘lishi kerak",creativeTitle:"Reklama studiyasi",creativeHint:"Mahsulot tayyor. AI generatsiyasi hali ulanmagan.",creativeNext:"Reklama studiyasiga o‘tish",original:"Asl rasm",noPhoto:"Rasm qo‘shilmagan",creativeEmpty:"Reklama yaratish keyingi bosqichda mavjud bo‘ladi.",savedReview:"Ma’lumotlar tekshirildi. Keyingi bosqich — reklama materiallari (AI hali ulanmagan).",storagePending:"Qoralama saqlanmoqda",photoError:"Rasm yuklashda xato"},
 ru:{back:"Назад",step:"01 / 06",title:"Что продаём?",desc:"Добавьте фото товара или ссылку на него.",gallery:"Галерея",camera:"Камера",upload:"Загрузить фото",drop:"Перетащите фото сюда",formats:"JPG, PNG, WebP · до 10 МБ",remove:"Удалить",change:"Заменить",or:"или",url:"Ссылка на товар",confirm:"Подтвердить",next:"Продолжить",ready:"Фото выбрано",valid:"Ссылка принята",invalid:"Введите корректную ссылку",type:"Выберите файл JPG, PNG или WebP",size:"Размер файла не должен превышать 10 МБ",decode:"Не удалось открыть изображение",required:"Добавьте фото или ссылку",hint:"Прототип: AI и платежи не подключены.",saved:"Черновик сохранён на устройстве",saving:"Сохранение…",storage:"Черновик доступен только в этом сеансе",clear:"Очистить черновик",editor:"Проверьте товар",editorHint:"AI не подключён. Заполните данные вручную.",name:"Название товара",description:"Описание",price:"Цена (сум)",source:"Источник товара",free:"Первый товар — без подписки",fee:"Комиссия с продажи",loading:"Проверяем изображение…",cost:"Себестоимость (сум, необязательно)",stock:"Наличие",available:"В наличии",unavailable:"Нет в наличии",profit:"Валовая прибыль",margin:"Маржа",profitHint:"Без учёта комиссий и расходов на рекламу",profitMissing:"Укажите цену и себестоимость для расчёта прибыли",review:"Сохранить товар",nameError:"Введите название товара",priceError:"Цена должна быть больше нуля",reviewed:"Данные проверены. Следующий этап — рекламные материалы (пока не подключён).",manual:"Ручное редактирование",negative:"Себестоимость выше цены",details:"О товаре",economics:"Цена и прибыль",currency:"UZS",costError:"Себестоимость должна быть целым неотрицательным числом",priceFormat:"Цена должна быть целым положительным числом",creativeTitle:"Студия рекламы",creativeHint:"Товар подготовлен. AI-генерация пока не подключена.",creativeNext:"Перейти в Creative Studio",original:"Исходное фото",noPhoto:"Фото не добавлено",creativeEmpty:"Создание рекламных материалов — следующий этап.",savedReview:"Данные проверены. Следующий этап — рекламные материалы (AI пока не подключён).",storagePending:"Черновик сохраняется",photoError:"Ошибка загрузки фото"}
};
type Message="ready"|"valid"|"invalid"|"type"|"size"|"decode"|"required"|"loading";
let dbPromise:Promise<IDBDatabase>|undefined;
function database(){
 if(!dbPromise)dbPromise=new Promise((resolve,reject)=>{
   const request=indexedDB.open("tesot-draft-v1",1);
   request.onupgradeneeded=()=>request.result.createObjectStore("drafts");
   request.onsuccess=()=>resolve(request.result);
   request.onerror=()=>reject(request.error);
   request.onblocked=()=>reject(new Error("Storage blocked"));
 }).catch(e=>{dbPromise=undefined;throw e;}) as Promise<IDBDatabase>;
 return dbPromise;
}
async function readDraft():Promise<Draft>{
 const db=await database();
 return new Promise((resolve,reject)=>{const req=db.transaction("drafts","readonly").objectStore("drafts").get("product");req.onsuccess=()=>{const raw=req.result;const safe={...empty};for(const k of Object.keys(empty) as (keyof Draft)[]){if(typeof raw?.[k]==="string")safe[k]=raw[k];}resolve(safe);};req.onerror=()=>reject(req.error);});
}
async function saveDraft(draft:Draft){
 const db=await database();
 return new Promise<void>((resolve,reject)=>{const tx=db.transaction("drafts","readwrite");tx.objectStore("drafts").put(draft,"product");tx.oncomplete=()=>resolve();tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error);});
}
function validURL(raw:string){
 try{const u=new URL(raw.trim());return ["https:","http:"].includes(u.protocol)&&!!u.hostname&&!u.username&&!u.password;}catch{return false;}
}
function fileData(file:File){return new Promise<string>((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result));reader.onerror=()=>reject(reader.error);reader.readAsDataURL(file);});}
function Icon({kind}:{kind:"camera"|"gallery"|"link"|"arrow"|"check"|"trash"}){
 return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{kind==="camera"?<><path d="M4 7h4l2-3h4l2 3h4a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z"/><circle cx="12" cy="13" r="4"/></>:kind==="gallery"?<><rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="8" cy="8" r="1.5"/><path d="m3 17 6-6 4 4 3-3 5 5"/></>:kind==="link"?<><path d="m10 13 4-4M8 16l-2 2a4 4 0 0 1-6-6l5-5a4 4 0 0 1 6 0m2 1 2-2a4 4 0 0 1 6 6l-5 5a4 4 0 0 1-6 0" transform="translate(1 0)"/></>:kind==="arrow"?<path d="M5 12h14m-6-6 6 6-6 6"/>:kind==="check"?<path d="m5 12 4 4 10-10"/>:<><path d="M4 7h16M9 7V4h6v3m3 0-1 13H7L6 7"/></>}</svg>;
}
export default function AddProduct({lang,back,titleRef,Button}:{lang:Lang;back:()=>void;titleRef:RefObject<HTMLHeadingElement|null>;Button:ComponentType<ButtonHTMLAttributes<HTMLButtonElement>>}){
 const t=text[lang];
 const [draft,setDraft]=useState<Draft>(empty);
 const [editor,setEditor]=useState(false);
 const [creative,setCreative]=useState(false);
 const [promote,setPromote]=useState(false);
 const [landing,setLanding]=useState(false);
 const [dashboard,setDashboard]=useState(false);
 const [review,setReview]=useState<"nameError"|"priceError"|"priceFormat"|"costError"|"reviewed"|null>(null);
 const [message,setMessage]=useState<Message|null>(null);
 const [drag,setDrag]=useState(false);
 const [storage,setStorage]=useState<"loading"|"saving"|"saved"|"storage">("loading");
 const [hydrated,setHydrated]=useState(false);
 const [busy,setBusy]=useState(false);
 const input=useRef<HTMLInputElement>(null);
 const revision=useRef(0), fileRevision=useRef(0), mounted=useRef(false);
 const editorFocus=useRef(false);
 useEffect(()=>{mounted.current=true;let alive=true;readDraft().then(d=>{if(alive&&revision.current===0)setDraft(d);}).catch(()=>{if(alive)setStorage("storage");}).finally(()=>{if(alive)setHydrated(true);});return()=>{alive=false;mounted.current=false;fileRevision.current++;};},[]);
 useEffect(()=>{if(!hydrated)return;let alive=true;const generation=revision.current;setStorage("saving");saveDraft(draft).then(()=>{if(alive&&revision.current===generation)setStorage("saved");}).catch(()=>{if(alive&&revision.current===generation)setStorage("storage");});return()=>{alive=false;};},[draft,hydrated]);
 useEffect(()=>{if(editorFocus.current){editorFocus.current=false;titleRef.current?.focus({preventScroll:true});window.scrollTo(0,0);}},[editor,creative,promote,landing,dashboard,titleRef]);
 function edit(patch:Partial<Draft>){setReview(null);revision.current++;setStorage("saving");setDraft(d=>({...d,creativeConfirmed:"no",campaignConfirmed:"no",checkoutReviewed:"no",...patch}));}
 function pick(camera:boolean){const el=input.current;if(!el)return;if(camera)el.setAttribute("capture","environment");else el.removeAttribute("capture");el.click();}
 async function take(file?:File){
   if(!file)return;
   const id=++fileRevision.current;setMessage(null);
   if(!accepted.includes(file.type)){setBusy(false);setMessage("type");return;}
   if(file.size>MAX){setBusy(false);setMessage("size");return;}
   setBusy(true);setMessage("loading");
   try{const data=await fileData(file);const img=new window.Image();img.src=data;await img.decode();if(!img.naturalWidth||!img.naturalHeight)throw Error();if(!mounted.current||id!==fileRevision.current)return;edit({photo:data,filename:file.name});setMessage("ready");}
   catch{if(mounted.current&&id===fileRevision.current)setMessage("decode");}
   finally{if(mounted.current&&id===fileRevision.current)setBusy(false);}
 }
 function upload(e:ChangeEvent<HTMLInputElement>){const file=e.target.files?.[0];e.target.value="";void take(file);}
 function drop(e:DragEvent<HTMLDivElement>){e.preventDefault();setDrag(false);void take(e.dataTransfer.files[0]);}
 function clearPhoto(){fileRevision.current++;setBusy(false);edit({photo:"",filename:""});setMessage(null);}
 function confirm(){setMessage(validURL(draft.url)?"valid":"invalid");}
 function next(){if(busy||!hydrated)return;if(draft.url.trim()&&!validURL(draft.url)){setMessage("invalid");return;}if(!draft.photo&&!validURL(draft.url)){setMessage("required");return;}editorFocus.current=true;setEditor(true);setMessage(null);}
 function clear(){fileRevision.current++;setBusy(false);setDashboard(false);setLanding(false);setPromote(false);setCreative(false);edit(empty);setMessage(null);}
 function updateCreative(patch:Partial<Draft>){revision.current++;setStorage("saving");setDraft(d=>({...d,...patch}));}
 function amount(raw:string):number|null {
   const cleaned=raw.trim().replace(/[ \u00a0\u202f]/g,"");
   if(!/^\d{1,12}$/.test(cleaned))return null;
   const n=Number(cleaned);return Number.isSafeInteger(n)?n:null;
 }
 const parsedPrice=amount(draft.price),parsedCost=amount(draft.cost);
 const price=parsedPrice??0,cost=parsedCost??0;
 const canCalculate=parsedPrice!==null&&price>0&&parsedCost!==null;
 const gross=price-cost;
 const money=(n:number)=>new Intl.NumberFormat(lang==="uz"?"uz-UZ":"ru-RU",{maximumFractionDigits:0}).format(n);
 const priceInvalid=review==="priceError"||review==="priceFormat"||(draft.price!==""&&parsedPrice===null);
 const costInvalid=review==="costError"||(draft.cost!==""&&parsedCost===null);
 function reviewProduct(){
   if(busy)return;
   if(!draft.title.trim()){setReview("nameError");document.getElementById("draft-name")?.focus();return;}
   if(parsedPrice===null||price<=0){setReview(draft.price&&parsedPrice===null?"priceFormat":"priceError");document.getElementById("draft-price")?.focus();return;}
   if(draft.cost!==""&&parsedCost===null){setReview("costError");document.getElementById("draft-cost")?.focus();return;}
   setReview("reviewed");
 }
 function openLanding(){if(draft.campaignConfirmed!=="yes"||storage==="saving"||storage==="loading")return;editorFocus.current=true;setLanding(true);}
 function openPromote(){if(draft.creativeConfirmed!=="yes"||storage==="saving"||storage==="loading")return;editorFocus.current=true;setPromote(true);}
 function openCreative(){if(review!=="reviewed"||busy||storage==="saving"||storage==="loading")return;editorFocus.current=true;setCreative(true);}
 const status=message?t[message]:draft.photo?t.ready:t.hint;
 return <section className="entry add-product screen-enter" data-screen={dashboard?"dashboard":landing?"landing":promote?"promote":creative?"creative":editor?"editor":"add-product"}>
 <div className="entry-nav"><Button className="back" type="button" onClick={()=>{if(dashboard){editorFocus.current=true;setDashboard(false);}else if(landing){editorFocus.current=true;setLanding(false);}else if(promote){editorFocus.current=true;setPromote(false);}else if(creative){editorFocus.current=true;setCreative(false);}else if(editor){editorFocus.current=true;setEditor(false);}else back();}}>← {t.back}</Button><span>{dashboard?"06 / 06":landing?"05 / 06":promote?"04 / 06":creative?"03 / 06":editor?"02 / 06":t.step}</span></div>
 <div className="entry-heading"><h1 ref={titleRef} tabIndex={-1}>{dashboard?(lang==="ru"?"Продажи и аналитика":"Savdo va tahlil"):landing?(lang==="ru"?"Страница товара":"Mahsulot sahifasi"):promote?(lang==="ru"?"Продвигайте товар":"Mahsulotni reklama qiling"):creative?t.creativeTitle:editor?t.editor:t.title}</h1><p>{dashboard?(lang==="ru"?"Планируйте экономику. Фактические данные пока недоступны.":"Iqtisodiyotni rejalashtiring. Haqiqiy ma’lumotlar hali mavjud emas."):landing?(lang==="ru"?"Подготовьте страницу и проверьте оформление.":"Sahifani tayyorlang va rasmiylashtirishni tekshiring."):promote?(lang==="ru"?"Подготовьте рекламную кампанию без запуска.":"Reklama kampaniyasini ishga tushirmasdan tayyorlang."):creative?t.creativeHint:editor?t.editorHint:t.desc}</p></div>
 {dashboard?<Dashboard lang={lang} draft={draft} product={{title:draft.title.trim(),description:draft.description,price,cost:parsedCost,stock:draft.stock}} photo={draft.photo} storage={storage} onChange={updateCreative} Button={Button}/>:landing?<><Landing lang={lang} draft={draft} product={{title:draft.title.trim(),description:draft.description,price,stock:draft.stock}} photo={draft.photo} storage={storage} onChange={updateCreative} Button={Button}/><Button type="button" className="creative-next dashboard-next" disabled={storage==="saving"||storage==="loading"} onClick={()=>{editorFocus.current=true;setDashboard(true);}}>{lang==="ru"?"Открыть аналитику":"Tahlilni ochish"}<Icon kind="arrow"/></Button></>:promote?<><Promote lang={lang} draft={draft} product={{title:draft.title.trim(),price,kind:draft.creativeKind,ratio:draft.creativeRatio}} photo={draft.photo} storage={storage} onChange={updateCreative} Button={Button}/>{draft.campaignConfirmed==="yes"&&<Button type="button" className="creative-next landing-next" disabled={storage==="saving"||storage==="loading"} onClick={openLanding}>{lang==="ru"?"Подготовить страницу товара":"Mahsulot sahifasini tayyorlash"}<Icon kind="arrow"/></Button>}</>:creative?<div className="creative-handoff">
   {draft.photo&&<div className="editor-photo"><img src={draft.photo} alt={t.original}/></div>}
   <div className="creative-summary"><span className="manual-tag">{t.manual}</span><strong>{draft.title.trim()}</strong><span>{money(price)} {t.currency}</span><small>{draft.stock==="available"?t.available:t.unavailable}</small></div>
   {draft.url&&<div className="editor-source"><strong>{t.source}</strong><span>{draft.url}</span></div>}
   <p className="creative-empty">{t.creativeEmpty}</p>
   <CreativeStudio lang={lang} photo={draft.photo} title={draft.title.trim()} price={money(price)+" "+t.currency}
     kind={(["product","lifestyle","banner","ugc"].includes(draft.creativeKind)?draft.creativeKind:"product") as CreativeKind}
     ratio={(["1:1","4:5","9:16"].includes(draft.creativeRatio)?draft.creativeRatio:"1:1") as CreativeRatio}
     onKind={creativeKind=>updateCreative({creativeKind,creativeConfirmed:"no",campaignConfirmed:"no"})} onRatio={creativeRatio=>updateCreative({creativeRatio,creativeConfirmed:"no",campaignConfirmed:"no"})} confirmed={draft.creativeConfirmed==="yes"} onConfirm={()=>updateCreative({creativeConfirmed:"yes"})} storage={storage} Button={Button}/>
   {draft.creativeConfirmed==="yes"&&<Button type="button" className="creative-next promote-next" disabled={storage==="saving"||storage==="loading"} onClick={openPromote}>{lang==="ru"?"Настроить продвижение":"Reklamani sozlash"}<Icon kind="arrow"/></Button>}
 </div>:editor?<div className="editor-fields product-editor-v1 product-editor-v2">
   <div className="editor-media-card">
     {draft.photo?<div className="editor-photo"><img src={draft.photo} alt={t.original}/></div>:<div className="editor-no-photo"><Icon kind="gallery"/><small>{t.noPhoto}</small></div>}
     <div className="editor-media-info"><span className="manual-tag">{t.manual}</span><strong>{draft.photo?t.original:t.upload}</strong><small>{draft.filename||t.formats}</small>
       <div className="editor-media-actions"><Button type="button" className="photo-action" onClick={()=>pick(false)}>{draft.photo?t.change:t.gallery}</Button><Button type="button" className="photo-action icon-only" aria-label={t.camera} onClick={()=>pick(true)}><Icon kind="camera"/></Button></div>
     </div>
     <input ref={input} className="editor-file" type="file" accept="image/jpeg,image/png,image/webp" aria-label={t.upload} tabIndex={-1} onChange={upload}/>
   </div>
   {message&&<p className="editor-upload-feedback" aria-live="polite">{t[message]}</p>}
   {draft.url&&<div className="editor-source"><strong>{t.source}</strong><span>{draft.url}</span></div>}
   <div className="editor-card"><h2>{t.details}</h2>
   <label htmlFor="draft-name">{t.name}</label><input id="draft-name" aria-invalid={review==="nameError"} value={draft.title} maxLength={120} onChange={e=>edit({title:e.target.value})}/>
   <label htmlFor="draft-description">{t.description}</label><textarea id="draft-description" value={draft.description} maxLength={2000} rows={3} onChange={e=>edit({description:e.target.value})}/>
   <small className="editor-count">{draft.description.length}/2000</small></div>
   <div className="editor-card economics-card"><h2>{t.economics}</h2>
   <div className="money-grid"><div><label htmlFor="draft-price">{t.price}</label><input id="draft-price" aria-invalid={priceInvalid} type="text" inputMode="numeric" value={draft.price} maxLength={20} onChange={e=>edit({price:e.target.value})}/></div>
   <div><label htmlFor="draft-cost">{t.cost}</label><input id="draft-cost" aria-invalid={costInvalid} inputMode="numeric" value={draft.cost} maxLength={20} onChange={e=>edit({cost:e.target.value})}/></div></div>
   <div className="profit-panel" data-negative={canCalculate&&gross<0}><div className="profit-row"><span>{t.profit}</span><strong data-profit>{canCalculate?money(gross):"—"}</strong></div><div className="profit-row"><span>{t.margin}</span><strong data-margin>{canCalculate?(gross/price*100).toFixed(1)+"%":"—"}</strong></div>{canCalculate&&<div className="profit-meter" aria-hidden="true"><i style={{width:Math.max(0,Math.min(100,gross/price*100))+"%"}}/></div>}<small>{canCalculate?t.profitHint:t.profitMissing}</small>{canCalculate&&gross<0&&<small className="loss-note">{t.negative}</small>}</div></div>
   <fieldset className="stock-field editor-card"><legend>{t.stock}</legend><div className="stock-options">{["available","unavailable"].map(value=><Button key={value} className="stock-option" type="button" aria-pressed={draft.stock===value} onClick={()=>edit({stock:value})}>{value==="available"?t.available:t.unavailable}</Button>)}</div></fieldset>
   <Button className="primary editor-save" type="button" disabled={busy} onClick={reviewProduct}>{t.review}<span><Icon kind="check"/></span></Button>
   {review&&<p className={"editor-review"+(review==="reviewed"?"":" is-error")} role="status">{review==="reviewed"?t.savedReview:t[review]}</p>}
   {review==="reviewed"&&<Button className="creative-next" type="button" disabled={busy||storage==="saving"||storage==="loading"} onClick={openCreative}>{t.creativeNext}<Icon kind="arrow"/></Button>}
 </div>:<>
 <div className={"upload product-drop"+(drag?" is-drag":"")} onDragOver={e=>{e.preventDefault();setDrag(true);}} onDragLeave={()=>setDrag(false)} onDrop={drop}>
   {draft.photo?<><img src={draft.photo} alt={t.ready}/><span className="file-name">{draft.filename}</span></>:<><div className="upload-symbol"><Icon kind="gallery"/></div><strong>{t.upload}</strong><span className="drop-copy">{t.drop}</span><small>{t.formats}</small></>}
   <input ref={input} type="file" accept="image/jpeg,image/png,image/webp" aria-label={t.upload} tabIndex={-1} onChange={upload}/>
 </div>
 <div className="photo-actions"><Button type="button" className="photo-action" onClick={()=>pick(false)}><Icon kind="gallery"/>{draft.photo?t.change:t.gallery}</Button><Button type="button" className="photo-action" onClick={()=>pick(true)}><Icon kind="camera"/>{t.camera}</Button>{draft.photo&&<Button type="button" className="photo-action icon-only" aria-label={t.remove} onClick={clearPhoto}><Icon kind="trash"/></Button>}</div>
 <div className="entry-or"><span/>{t.or}<span/></div>
 <div className="link-box"><label className="link-label" htmlFor="product-url">{t.url}</label><div className="url-row"><Icon kind="link"/><input id="product-url" type="url" inputMode="url" autoComplete="url" value={draft.url} maxLength={2048} aria-invalid={message==="invalid"} onChange={e=>{edit({url:e.target.value});setMessage(null);}} placeholder="https://..."/><Button type="button" className="link-confirm" aria-label={t.confirm} onClick={confirm}><Icon kind="check"/></Button></div></div>
 <p role="status" className={"entry-status"+(["invalid","type","size","decode","required"].includes(message||"")?" is-error":"")}>{status}</p>
 <Button type="button" className="primary entry-continue" disabled={busy||!hydrated} onClick={next}>{t.next}<span><Icon kind="arrow"/></span></Button>
 <div className="entry-plan"><span>{t.free}</span><small>{t.fee}</small></div>
 </>}
 <div className="draft-footer"><small data-storage={storage}>{storage==="loading"?t.saving:t[storage]}</small>{(draft.photo||draft.url||draft.title||draft.description||draft.price||draft.cost||draft.stock!=="available")&&<Button type="button" className="clear-draft" onClick={clear}>{t.clear}</Button>}</div>
 </section>;
}
