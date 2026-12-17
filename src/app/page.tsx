"use client";

import { useState, useRef, useEffect, type ChangeEvent, type PointerEvent, type MouseEvent, type ButtonHTMLAttributes } from "react";
import Image from "next/image";

const PRODUCT_IMAGE = "/tesot/product.webp";

type Lang = "uz" | "ru";
const copy = {
  uz: { eyebrow: "AI BILAN SAVDO", title: ["Mahsulot sizdan.", "Savdo oson."], desc: "Rasm yuklang. AI reklama va sotuv sahifasini tayyorlashga yordam beradi.", start: "Sotishni boshlash", free: "Birinchi mahsulot — obunasiz", demo: "Demo ssenariy", photo: "Mahsulot rasmi", ad: "AI reklama", order: "Buyurtma namunasi", pay: "249 000 so‘m", next: "Nima sotamiz?", back: "Orqaga", upload: "Rasm yuklash", link: "Mahsulot havolasi", hint: "Prototip: AI va to‘lovlar ulanmagan.", valid: "Havola qabul qilindi", invalid: "To‘g‘ri havola kiriting", accept: "Tasdiqlash", replay: "Animatsiyani qayta ko‘rish", stages: ["Mahsulot", "Reklama", "Buyurtma"], creative: "AI tayyorlagan reklama", fee: "Sotuvdan komissiya olinadi", imageReady: "Rasm tanlandi" },
  ru: { eyebrow: "ПРОДАЖИ С AI", title: ["Товар ваш.", "Продавать легко."], desc: "Загрузите фото. AI поможет подготовить рекламу и продающую страницу.", start: "Начать продавать", free: "Первый товар — без подписки", demo: "Демо-сценарий", photo: "Фото товара", ad: "AI-реклама", order: "Пример заказа", pay: "249 000 сум", next: "Что продаём?", back: "Назад", upload: "Загрузить фото", link: "Ссылка на товар", hint: "Прототип: AI и платежи не подключены.", valid: "Ссылка принята", invalid: "Введите корректную ссылку", accept: "Подтвердить", replay: "Повторить анимацию", stages: ["Товар", "Реклама", "Заказ"], creative: "Реклама, подготовленная AI", fee: "Комиссия с продажи", imageReady: "Фото выбрано" }
};

function ProductPhoto({ scene }: { scene: "source" | "creative" }) {
  return <Image src={PRODUCT_IMAGE} alt="" fill unoptimized loading="eager" sizes="(max-width: 480px) 55vw, 240px" className={"product-photo product-photo-"+scene} data-product-id="tesot-demo-bag-01"/>;
}


// Sample a damped oscillator once per release; the compositor animates the independent scale property.
const pressAnimations = new WeakMap<HTMLButtonElement, Animation>();
function stopPress(el: HTMLButtonElement) {
  pressAnimations.get(el)?.cancel();
  pressAnimations.delete(el);
}
function motionAllowed() { return !window.matchMedia("(prefers-reduced-motion: reduce)").matches; }
function springFrames(start: number) {
  const damping = 13, omega = 23;
  return Array.from({length: 33}, (_, i) => {
    const t = i / 32 * .48;
    const x = (start - 1) * Math.exp(-damping * t) * (Math.cos(omega * t) + damping / omega * Math.sin(omega * t));
    return {offset:i/32, scale: String(i===32 ? 1 : 1+x)};
  });
}
function release(el: HTMLButtonElement) {
  if (!el.hasAttribute("data-pressed")) return;
  const start = parseFloat(getComputedStyle(el).scale) || 1;
  el.removeAttribute("data-pressed");
  stopPress(el);
  if (!motionAllowed() || typeof el.animate!=="function") return;
  const a = el.animate(springFrames(start), {duration:480,easing:"linear"});
  pressAnimations.set(el,a);
  a.onfinish=()=>{if(pressAnimations.get(el)===a) pressAnimations.delete(el);};
}
function PressButton({onClick, ...props}: ButtonHTMLAttributes<HTMLButtonElement>) {
  const ref=useRef<HTMLButtonElement>(null);
  useEffect(()=>{const el=ref.current; if(!el)return; const media=window.matchMedia("(prefers-reduced-motion: reduce)"); const reset=()=>{el.removeAttribute("data-pressed");stopPress(el);}; const change=()=>{if(media.matches)reset();}; media.addEventListener("change",change);return()=>{media.removeEventListener("change",change);reset();};},[]);
  function down(e: PointerEvent<HTMLButtonElement>) {
    if (e.button!==0 || !e.isPrimary || !motionAllowed() || typeof e.currentTarget.animate!=="function") return;
    const el=e.currentTarget;
    const start=parseFloat(getComputedStyle(el).scale)||1;
    stopPress(el);
    el.setAttribute("data-pressed","");
    const a=el.animate([{scale:String(start)},{scale:".965"}],{duration:105,easing:"cubic-bezier(.2,.8,.2,1)",fill:"forwards"});
    pressAnimations.set(el,a);
  }
  function click(e: MouseEvent<HTMLButtonElement>) { release(e.currentTarget); onClick?.(e); }
  return <button {...props} ref={ref} onPointerDown={down} onPointerUp={e=>release(e.currentTarget)} onPointerCancel={e=>release(e.currentTarget)} onPointerLeave={e=>release(e.currentTarget)} onBlur={e=>release(e.currentTarget)} onClick={click}/>;
}

export default function Home() {
  const [lang, setLang] = useState<Lang>("uz");
  const [entered, setEntered] = useState(false);
  const [replay, setReplay] = useState(0);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const pendingFocus = useRef(false);
  function navigate(next: boolean) { pendingFocus.current = true; setEntered(next); }
  useEffect(() => { if (!pendingFocus.current) return; pendingFocus.current=false; titleRef.current?.focus({preventScroll:true}); window.scrollTo(0,0); }, [entered]);
  useEffect(() => { document.documentElement.lang=lang; }, [lang]);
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
    <header className="top"><span className="wordmark">tesot<span>.</span></span><div className="languages" role="group" aria-label={lang==="uz"?"Til":"Язык"}>{(["uz","ru"] as Lang[]).map(l => <PressButton key={l} type="button" aria-pressed={lang===l} onClick={()=>setLang(l)}>{l.toUpperCase()}</PressButton>)}</div></header>
    {!entered ? <>
      <section className="hero" aria-label={t.demo}>
        <div className="hero-top"><span className="demo-label"><span className="demo-dot"/>{t.demo}</span><PressButton type="button" className="replay" aria-label={t.replay} title={t.replay} onClick={()=>setReplay(n=>n+1)}><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2 6M20 4v7h-7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/></svg></PressButton></div>
        <div className="scene" key={replay} data-replay={replay}>
        <div className="glow"/><div className="light-sweep"/><div className="magic-halo" aria-hidden="true"/>
        <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
        <div className="source-card"><div className="source-image"><ProductPhoto scene="source"/><span className="photo-frame" aria-hidden="true"/></div><div className="mini-label">{t.photo}</div></div>
        <div className="creative-card" role="group" aria-label={t.creative}><div className="creative-top"><span className="ai-tag">✦ AI</span><span className="creative-dots">•••</span></div><div className="creative-image"><div className="studio-halo"/><ProductPhoto scene="creative"/><span className="studio-light" aria-hidden="true"/><span className="studio-caption" aria-hidden="true">STUDIO<br/>01</span></div><div className="creative-bottom"><strong>Milano</strong><span>{t.pay}</span></div></div>
        <div className="sale-card"><span className="sale-check"><svg viewBox="0 0 24 24" fill="none"><path d="m6 12 4 4 8-8" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"/></svg></span><span><small>{t.order}</small><b>{t.pay}</b></span></div>
        <div className="sparkle s1" aria-hidden="true">✦</div><div className="sparkle s2" aria-hidden="true">✧</div>
        </div>
        <div className="stage-track" role="group" aria-label={t.stages.join(" → ")} key={"track-"+replay}>{t.stages.map((s,i)=><div className={"stage stage-"+i} key={i}><span className="stage-line"><i/></span><span>{s}</span></div>)}</div>
      </section>
      <section className="intro-copy"><div className="eyebrow"><span/> {t.eyebrow}</div><h1 ref={titleRef} tabIndex={-1}>{t.title[0]}<br/><span>{t.title[1]}</span></h1><p>{t.desc}</p></section>
      <footer className="actions"><PressButton className="primary" type="button" onClick={()=>navigate(true)}>{t.start}<span aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="M5 12h13m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg></span></PressButton><p className="free-note"><span>✦</span> {t.free}<span className="fee-note">{t.fee}</span></p></footer>
    </> : <section className="entry screen-enter"><PressButton type="button" className="back" onClick={()=>navigate(false)}>← {t.back}</PressButton><h1 ref={titleRef} tabIndex={-1}>{t.next}</h1><label className="upload">{photo ? <img src={photo} alt={t.photo}/> : <span>＋</span>}<strong>{t.upload}</strong><input type="file" accept="image/*" onChange={upload}/></label><label className="link-label" htmlFor="product-url">{t.link}</label><input id="product-url" type="url" value={url} onChange={e=>{setUrl(e.target.value);setMessage("");}} placeholder="https://..."/><PressButton className="primary" type="button" onClick={accept}>{t.accept}<span aria-hidden="true">↗</span></PressButton><p role="status">{message ? t[message] : photo ? t.imageReady : t.hint}</p></section>}
  </main>;
}
