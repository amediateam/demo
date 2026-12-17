"use client";

import {useState,type ButtonHTMLAttributes,type ComponentType} from "react";

import {dimensions,downloadBlob,renderCreative} from "./creative-export";

export type CreativeKind="product"|"lifestyle"|"banner"|"ugc";
export type CreativeRatio="1:1"|"4:5"|"9:16";
type Lang="uz"|"ru";
type Props={lang:Lang;photo:string;title:string;price:string;kind:CreativeKind;ratio:CreativeRatio;onKind:(k:CreativeKind)=>void;onRatio:(r:CreativeRatio)=>void;confirmed:boolean;onConfirm:()=>void;storage:string;Button:ComponentType<ButtonHTMLAttributes<HTMLButtonElement>>};
const copy={
 ru:{heading:"Выберите креатив",subtitle:"Локальные макеты · без AI-генерации",product:"Фото товара",lifestyle:"Lifestyle",banner:"Баннер",ugc:"UGC-видео",productHint:"Чистый предметный макет",lifestyleHint:"Цветовая композиция, не новая фотосъёмка",bannerHint:"Фото, название и цена",ugcHint:"Сценарный план, не видео",format:"Формат",preview:"Предпросмотр макета",missing:"Добавьте фото в редакторе для предпросмотра",original:"Исходное фото товара",story:"План ролика · 15 секунд",hook:"Показать товар и привлечь внимание",demo:"Показать детали и применение",cta:"Призыв узнать больше",select:"Выбрать макет",selected:"Макет выбран",next:"Подготовка к публикации — следующий этап. Реклама не запущена.",local:"Локальный макет",plan:"Сохранить выбор",unavailable:"AI-генерация фото и видео не подключена.",export:"Скачать PNG",exportPlan:"Скачать сценарий TXT",exporting:"Подготовка файла…",exported:"Файл подготовлен для скачивания",exportError:"Не удалось подготовить файл. Попробуйте ещё раз.",saving:"Сохраняется на устройстве…",session:"Выбор только в текущем сеансе",durable:"Выбор сохранён на устройстве",full:"Исходное фото без обрезки",shot:"Кадр",dimensions:"Размер экспорта",note:"Предпросмотр приближённый; PNG формируется локально.",planNote:"Сценарный план, не готовое видео."},
 uz:{heading:"Kreativni tanlang",subtitle:"Mahalliy maketlar · AI generatsiyasisiz",product:"Mahsulot rasmi",lifestyle:"Lifestyle",banner:"Banner",ugc:"UGC video",productHint:"Sodda mahsulot maketi",lifestyleHint:"Rangli kompozitsiya, yangi fotosurat emas",bannerHint:"Rasm, nom va narx",ugcHint:"Ssenariy rejasi, video emas",format:"Format",preview:"Maketni ko‘rish",missing:"Maketni ko‘rish uchun tahrirlagichda rasm qo‘shing",original:"Mahsulotning asl rasmi",story:"Video rejasi · 15 soniya",hook:"Mahsulotni ko‘rsatish va e’tiborni jalb qilish",demo:"Tafsilotlar va foydalanishni ko‘rsatish",cta:"Batafsil ma’lumot olishga chaqirish",select:"Maketni tanlash",selected:"Maket tanlandi",next:"Nashrga tayyorlash — keyingi bosqich. Reklama ishga tushirilmagan.",local:"Mahalliy maket",plan:"Tanlovni saqlash",unavailable:"AI rasm va video generatsiyasi ulanmagan.",export:"PNG yuklab olish",exportPlan:"Ssenariyni TXT yuklab olish",exporting:"Fayl tayyorlanmoqda…",exported:"Fayl yuklab olishga tayyor",exportError:"Faylni tayyorlab bo‘lmadi. Qayta urinib ko‘ring.",saving:"Qurilmada saqlanmoqda…",session:"Tanlov faqat shu seansda",durable:"Tanlov qurilmada saqlandi",full:"Asl rasm kesilmaydi",shot:"Kadr",dimensions:"Eksport o‘lchami",note:"Ko‘rinish taxminiy; PNG mahalliy yaratiladi.",planNote:"Ssenariy rejasi, tayyor video emas."}
};
const kinds:CreativeKind[]=["product","lifestyle","banner","ugc"];
const ratios:CreativeRatio[]=["1:1","4:5","9:16"];
export default function CreativeStudio({lang,photo,title,price,kind,ratio,onKind,onRatio,confirmed,onConfirm,storage,Button}:Props){
 const t=copy[lang];const [exporting,setExporting]=useState(false);const [feedback,setFeedback]=useState<"exported"|"exportError"|null>(null);
 const [rw,rh]=ratio.split(":").map(Number);
 const hints={product:t.productHint,lifestyle:t.lifestyleHint,banner:t.bannerHint,ugc:t.ugcHint};
 function selectKind(k:CreativeKind){if(k===kind)return;setFeedback(null);onKind(k);}
 function selectRatio(r:CreativeRatio){if(r===ratio)return;setFeedback(null);onRatio(r);}
 const [width,height]=dimensions[ratio];
 const shots=[["0–3",t.hook],["3–10",t.demo],["10–15",t.cta]];
 async function exportFile(){if(exporting)return;setExporting(true);setFeedback(null);try{if(kind==="ugc"){downloadBlob(new Blob([[title,price,ratio,t.story,t.planNote,...shots.map(([time,desc])=>time+"s — "+desc)].join("\n")],{type:"text/plain;charset=utf-8"}),"tesot-ugc-"+ratio.replace(":","x")+".txt");}else{if(!photo)return;downloadBlob(await renderCreative(photo,title,price,kind,ratio),"tesot-"+kind+"-"+width+"x"+height+".png");}setFeedback("exported");}catch{setFeedback("exportError");}finally{setExporting(false);}}
 return <section className="studio-v1 studio-v2" aria-label={t.heading}>
   <div className="studio-heading"><h2>{t.heading}</h2><small>{t.subtitle}</small></div>
   <div className="studio-kinds" role="group" aria-label={t.heading}>
    {kinds.map(k=><Button className="studio-kind" type="button" key={k} aria-pressed={kind===k} disabled={exporting} onClick={()=>selectKind(k)}><strong>{t[k]}</strong><small>{hints[k]}</small></Button>)}
   </div>
   <div className="studio-format"><h3>{t.format}</h3><div role="group" aria-label={t.format} className="studio-ratios">{ratios.map(r=><Button key={r} className="studio-ratio" type="button" aria-pressed={ratio===r} disabled={exporting} onClick={()=>selectRatio(r)}>{r}</Button>)}</div></div>
   {kind==="ugc"?<div className="studio-story"><h3>{t.story}</h3>{shots.map(([time,desc])=><div className="story-row" key={time}><span>{time}s</span><div><small>{t.shot} {shots.findIndex(s=>s[0]===time)+1}</small><p>{desc}</p></div></div>)}</div>:
   <div className="studio-preview" aria-label={t.preview}><div className="studio-artboard" data-kind={kind} data-ratio={ratio} style={{aspectRatio:rw+"/"+rh}}>
      {photo?<img className="studio-original" src={photo} alt={t.original}/>:<div className="studio-missing">{t.missing}</div>}
      {kind==="banner"&&<div className="studio-banner-copy"><strong>{title}</strong><span>{price}</span></div>}
   </div><small>{t.local} · {ratio}</small><small className="studio-dimensions" data-export-size={width+"x"+height}>{t.dimensions}: {width} × {height} px</small><small>{t.full}</small><small>{t.note}</small></div>}
   <Button className="studio-export" type="button" disabled={exporting||(!photo&&kind!=="ugc")} onClick={exportFile}>{exporting?t.exporting:kind==="ugc"?t.exportPlan:t.export}<span aria-hidden="true">↓</span></Button>
   {feedback&&<p className="studio-export-feedback" role="status">{t[feedback]}</p>}
   <p className="studio-api-note">{t.unavailable}</p>
   <Button className="primary studio-select" type="button" disabled={!photo&&kind!=="ugc"} onClick={onConfirm}>{kind==="ugc"?t.plan:t.select}<span aria-hidden="true">✓</span></Button>
   {confirmed&&<div className="studio-confirm" role="status"><strong>{t.selected}</strong><small data-confirm-state={storage}>{storage==="saved"?t.durable:storage==="storage"?t.session:t.saving}</small><p>{t.next}</p></div>}
 </section>;
}
