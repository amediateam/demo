"use client";

import { useState, useRef, type ChangeEvent } from "react";

type Lang = "uz" | "ru";
const copy = {
  uz: { eyebrow: "AI BILAN SAVDO", title: ["Mahsulot sizdan.", "Savdo oson."], desc: "Rasm yuklang. AI reklama va sotuv sahifasini tayyorlashga yordam beradi.", start: "Sotishni boshlash", free: "Birinchi mahsulot — obunasiz", demo: "Demo ssenariy", photo: "Mahsulot rasmi", ad: "AI reklama", order: "Buyurtma namunasi", pay: "249 000 so‘m", next: "Nima sotamiz?", back: "Orqaga", upload: "Rasm yuklash", link: "Mahsulot havolasi", hint: "Prototip: AI va to‘lovlar ulanmagan.", valid: "Havola qabul qilindi", invalid: "To‘g‘ri havola kiriting", accept: "Tasdiqlash", replay: "Animatsiyani qayta ko‘rish", stages: ["Mahsulot", "Reklama", "Buyurtma"], creative: "AI tayyorlagan reklama", fee: "Sotuvdan komissiya olinadi", imageReady: "Rasm tanlandi" },
  ru: { eyebrow: "ПРОДАЖИ С AI", title: ["Товар ваш.", "Продавать легко."], desc: "Загрузите фото. AI поможет подготовить рекламу и продающую страницу.", start: "Начать продавать", free: "Первый товар — без подписки", demo: "Демо-сценарий", photo: "Фото товара", ad: "AI-реклама", order: "Пример заказа", pay: "249 000 сум", next: "Что продаём?", back: "Назад", upload: "Загрузить фото", link: "Ссылка на товар", hint: "Прототип: AI и платежи не подключены.", valid: "Ссылка принята", invalid: "Введите корректную ссылку", accept: "Подтвердить", replay: "Повторить анимацию", stages: ["Товар", "Реклама", "Заказ"], creative: "Реклама, подготовленная AI", fee: "Комиссия с продажи", imageReady: "Фото выбрано" }
};

function Bag({ id }: { id: string }) {
  return <svg viewBox="0 0 180 180" aria-hidden="true" className="bag">
    <defs>
      <linearGradient id={id+"body"} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#C9A67C"/><stop offset="1" stopColor="#8D6446"/></linearGradient>
      <linearGradient id={id+"flap"} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#E5C9A5"/><stop offset="1" stopColor="#B89065"/></linearGradient>
    </defs>
    <ellipse cx="90" cy="154" rx="61" ry="10" fill="#5B4530" opacity=".14"/>
    <path d="M61 68V46c0-39 58-39 58 0v22" fill="none" stroke="#98724E" strokeWidth="9" strokeLinecap="round"/>
    <path d="M42 58h96l12 79q1 13-13 13H43q-14 0-13-13Z" fill={"url(#"+id+"body)"}/>
    <path d="M42 58h96l-6 40q-4 15-42 19-38-4-42-19Z" fill={"url(#"+id+"flap)"}/>
    <path d="M43 65h94M37 139h106" stroke="#F4DEBF" opacity=".55" strokeDasharray="2 3" fill="none"/>
    <rect x="80" y="98" width="20" height="19" rx="4" fill="#D8B975"/><rect x="85" y="103" width="10" height="9" rx="2" fill="#A37C41"/>
  </svg>;
}

export default function Home() {
  const [lang, setLang] = useState<Lang>("uz");
  const [entered, setEntered] = useState(false);
  const [replay, setReplay] = useState(0);
  const titleRef = useRef<HTMLHeadingElement>(null);
  function navigate(next: boolean) { setEntered(next); requestAnimationFrame(() => titleRef.current?.focus()); }
  const [photo, setPhoto] = useState("");
  const [url, setUrl] = useState("");
  const [message, setMessage] = useState<"" | "valid" | "invalid">("");
  const t = copy[lang];
  function upload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => { setPhoto(String(reader.result)); setMessage(""); };
    reader.readAsDataURL(file);
  }
  function accept() {
    try { const parsed = new URL(url); if (!["https:", "http:"].includes(parsed.protocol)) throw Error(); setMessage("valid"); }
    catch { setMessage("invalid"); }
  }
  return <main className="tesot" lang={lang}>
    <header className="top"><span className="wordmark">tesot<span>.</span></span><div className="languages" aria-label="Language">{(["uz","ru"] as Lang[]).map(l => <button key={l} type="button" aria-pressed={lang===l} onClick={()=>setLang(l)}>{l.toUpperCase()}</button>)}</div></header>
    {!entered ? <>
      <section className="hero" aria-label={t.demo}>
        <div className="hero-top"><span className="demo-label"><span className="demo-dot"/>{t.demo}</span><button type="button" className="replay" aria-label={t.replay} title={t.replay} onClick={()=>setReplay(n=>n+1)}><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2 6M20 4v7h-7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/></svg></button></div>
        <div className="scene" key={replay} data-replay={replay}>
        <div className="glow"/><div className="light-sweep"/>
        <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
        <div className="source-card"><div className="source-image"><Bag id="source"/></div><div className="mini-label">{t.photo}</div></div>
        <div className="creative-card" aria-label={t.creative}><div className="creative-top"><span className="ai-tag">✦ AI</span><span className="creative-dots">•••</span></div><div className="creative-image"><div className="studio-halo"/><Bag id="creative"/><span className="studio-caption" aria-hidden="true">MILANO<br/>COLLECTION</span></div><div className="creative-bottom"><strong>Milano</strong><span>{t.pay}</span></div></div>
        <div className="sale-card"><span className="sale-check"><svg viewBox="0 0 24 24" fill="none"><path d="m6 12 4 4 8-8" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"/></svg></span><span><small>{t.order}</small><b>{t.pay}</b></span></div>
        <div className="sparkle s1">✦</div><div className="sparkle s2">✧</div>
        </div>
        <div className="stage-track" aria-label={t.stages.join(" → ")} key={"track-"+replay}>{t.stages.map((s,i)=><div className={"stage stage-"+i} key={i}><span className="stage-line"><i/></span><span>{s}</span></div>)}</div>
      </section>
      <section className="intro-copy"><div className="eyebrow"><span/> {t.eyebrow}</div><h1 ref={titleRef} tabIndex={-1}>{t.title[0]}<br/><span>{t.title[1]}</span></h1><p>{t.desc}</p></section>
      <footer className="actions"><button className="primary" type="button" onClick={()=>navigate(true)}>{t.start}<span aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="M5 12h13m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg></span></button><p className="free-note"><span>✦</span> {t.free}<span className="fee-note">{t.fee}</span></p></footer>
    </> : <section className="entry"><button type="button" className="back" onClick={()=>navigate(false)}>← {t.back}</button><h1 ref={titleRef} tabIndex={-1}>{t.next}</h1><label className="upload">{photo ? <img src={photo} alt={t.photo}/> : <span>＋</span>}<strong>{t.upload}</strong><input type="file" accept="image/*" onChange={upload}/></label><label className="link-label" htmlFor="product-url">{t.link}</label><input id="product-url" type="url" value={url} onChange={e=>{setUrl(e.target.value);setMessage("");}} placeholder="https://..."/><button className="primary" type="button" onClick={accept}>{t.accept}<span>↗</span></button><p role="status">{message ? t[message] : photo ? t.imageReady : t.hint}</p></section>}
  </main>;
}
