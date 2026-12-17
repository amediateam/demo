"use client";

import {useState,type ButtonHTMLAttributes,type ComponentType} from "react";

export type CreativeKind="product"|"lifestyle"|"banner"|"ugc";
export type CreativeRatio="1:1"|"4:5"|"9:16";
type Lang="uz"|"ru";
type Props={lang:Lang;photo:string;title:string;price:string;kind:CreativeKind;ratio:CreativeRatio;onKind:(k:CreativeKind)=>void;onRatio:(r:CreativeRatio)=>void;Button:ComponentType<ButtonHTMLAttributes<HTMLButtonElement>>};
const copy={
 ru:{heading:"Выберите креатив",subtitle:"Локальные макеты · без AI-генерации",product:"Фото товара",lifestyle:"Lifestyle",banner:"Баннер",ugc:"UGC-видео",productHint:"Чистый предметный макет",lifestyleHint:"Цветовая композиция, не новая фотосъёмка",bannerHint:"Фото, название и цена",ugcHint:"Сценарный план, не видео",format:"Формат",preview:"Предпросмотр макета",missing:"Добавьте фото в редакторе для предпросмотра",original:"Исходное фото товара",story:"План ролика · 15 секунд",hook:"Показать товар и привлечь внимание",demo:"Показать детали и применение",cta:"Призыв узнать больше",select:"Выбрать макет",selected:"Макет выбран",next:"Подготовка к публикации — следующий этап. Реклама не запущена.",local:"Локальный макет",plan:"Сохранить выбор",unavailable:"AI-генерация фото и видео не подключена."},
 uz:{heading:"Kreativni tanlang",subtitle:"Mahalliy maketlar · AI generatsiyasisiz",product:"Mahsulot rasmi",lifestyle:"Lifestyle",banner:"Banner",ugc:"UGC video",productHint:"Sodda mahsulot maketi",lifestyleHint:"Rangli kompozitsiya, yangi fotosurat emas",bannerHint:"Rasm, nom va narx",ugcHint:"Ssenariy rejasi, video emas",format:"Format",preview:"Maketni ko‘rish",missing:"Maketni ko‘rish uchun tahrirlagichda rasm qo‘shing",original:"Mahsulotning asl rasmi",story:"Video rejasi · 15 soniya",hook:"Mahsulotni ko‘rsatish va e’tiborni jalb qilish",demo:"Tafsilotlar va foydalanishni ko‘rsatish",cta:"Batafsil ma’lumot olishga chaqirish",select:"Maketni tanlash",selected:"Maket tanlandi",next:"Nashrga tayyorlash — keyingi bosqich. Reklama ishga tushirilmagan.",local:"Mahalliy maket",plan:"Tanlovni saqlash",unavailable:"AI rasm va video generatsiyasi ulanmagan."}
};
const kinds:CreativeKind[]=["product","lifestyle","banner","ugc"];
const ratios:CreativeRatio[]=["1:1","4:5","9:16"];
export default function CreativeStudio({lang,photo,title,price,kind,ratio,onKind,onRatio,Button}:Props){
 const t=copy[lang];const [confirmed,setConfirmed]=useState(false);
 const [rw,rh]=ratio.split(":").map(Number);
 const hints={product:t.productHint,lifestyle:t.lifestyleHint,banner:t.bannerHint,ugc:t.ugcHint};
 function selectKind(k:CreativeKind){setConfirmed(false);onKind(k);}
 function selectRatio(r:CreativeRatio){setConfirmed(false);onRatio(r);}
 return <section className="studio-v1" aria-label={t.heading}>
   <div className="studio-heading"><h2>{t.heading}</h2><small>{t.subtitle}</small></div>
   <div className="studio-kinds" role="group" aria-label={t.heading}>
    {kinds.map(k=><Button className="studio-kind" type="button" key={k} aria-pressed={kind===k} onClick={()=>selectKind(k)}><strong>{t[k]}</strong><small>{hints[k]}</small></Button>)}
   </div>
   <div className="studio-format"><h3>{t.format}</h3><div role="group" aria-label={t.format} className="studio-ratios">{ratios.map(r=><Button key={r} className="studio-ratio" type="button" aria-pressed={ratio===r} onClick={()=>selectRatio(r)}>{r}</Button>)}</div></div>
   {kind==="ugc"?<div className="studio-story"><h3>{t.story}</h3>{[["0–3",t.hook],["3–10",t.demo],["10–15",t.cta]].map(([time,desc])=><div className="story-row" key={time}><span>{time}s</span><p>{desc}</p></div>)}</div>:
   <div className="studio-preview" aria-label={t.preview}><div className="studio-artboard" data-kind={kind} data-ratio={ratio} style={{aspectRatio:rw+"/"+rh}}>
      {photo?<img className="studio-original" src={photo} alt={t.original}/>:<div className="studio-missing">{t.missing}</div>}
      {kind==="banner"&&<div className="studio-banner-copy"><strong>{title}</strong><span>{price}</span></div>}
   </div><small>{t.local} · {ratio}</small></div>}
   <p className="studio-api-note">{t.unavailable}</p>
   <Button className="primary studio-select" type="button" disabled={!photo&&kind!=="ugc"} onClick={()=>setConfirmed(true)}>{kind==="ugc"?t.plan:t.select}<span aria-hidden="true">✓</span></Button>
   {confirmed&&<div className="studio-confirm" role="status"><strong>{t.selected}</strong><p>{t.next}</p></div>}
 </section>;
}
