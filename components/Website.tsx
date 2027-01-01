"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { additionalServices, groups, products } from "./content";
import { ServiceEcosystem } from "./ServiceEcosystem";

type Detail = { kind: "product" | "support"; index: number } | {kind:"login" | "review"};
const policyLinks = [["SEBI","https://www.sebi.gov.in/"],["AMFI","https://www.amfiindia.com/"]] as const;

function External({href,children,className=""}:{href:string;children:ReactNode;className?:string}){
 return <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children} <span aria-hidden="true">↗</span></a>
}
function Brand(){return <a href="#home" aria-label="BAZAARVISTAAR home" className="brand"><span className="sample-brand">BAZAARVISTAAR<small>MFD SAMPLE TEMPLATE</small></span></a>}
function Tag({children}:{children:ReactNode}){return <div className="tag">{children}</div>}
function Reveal({children}:{children:ReactNode}){
 const reduce=useReducedMotion();
 return <motion.div initial={false} whileInView={reduce?{}:{opacity:[0.65,1],y:[16,0]}} viewport={{amount:0.15,once:false}} transition={{duration:.6,ease:"easeOut"}}>{children}</motion.div>
}
function Header({open}:{open:(d:Detail)=>void}){
 const [menu,setMenu]=useState(false);
 useEffect(()=>{const listener=(e:KeyboardEvent)=>{if(e.key==="Escape")setMenu(false)};window.addEventListener("keydown",listener);return()=>window.removeEventListener("keydown",listener)},[]);
 return <><div className="top"><div className="wrap top-inner"><span>Website design demonstration for mutual fund distributors</span></div></div>
 <header><div className="wrap header-inner"><Brand/><nav id="navigation" className={menu?"open":""} aria-label="Main navigation">
 {[[ "Home","#home"],["About Us","#about"],["Wealth Products","#products"],["Investor Zone","#investor"],["Contact Us","#contact"]].map(([label,href])=><a href={href} key={href} onClick={()=>setMenu(false)}>{label}</a>)}
 </nav><button className="btn login" onClick={()=>{setMenu(false);open({kind:"login"})}}>Client Login ↗</button><button type="button" className="hamb" aria-label={menu?"Close navigation":"Open navigation"} aria-expanded={menu} aria-controls="navigation" onClick={()=>setMenu(!menu)}>{menu?"✕":"☰"}</button></div></header></>
}
function Hero({open}:{open:(d:Detail)=>void}){
 const reduce=useReducedMotion();
 return <section className="hero" id="home"><motion.div className="hero-image" aria-hidden="true" initial={{scale:1}} animate={{scale:reduce?1:1.045}} transition={{duration:3.8,ease:"easeOut"}}/><div className="wrap hero-inner"><motion.div initial={false} animate={reduce?{}:{opacity:[.7,1],y:[18,0]}} transition={{duration:.8,ease:"easeOut"}}><Tag>BAZAARVISTAAR · MFD Sample Template</Tag><h1>Invest with understanding.<br/><em>A wider world  of wealth.</em></h1><p>Explore traditional and alternative investments grounded in your goals, investment horizon and comfort with risk.</p><div className="actions flex flex-wrap gap-3"><button className="btn gold" onClick={()=>open({kind:"review"})}>Request a Review</button><a className="btn outline" href="#products">Explore Products →</a></div></motion.div></div></section>
}
const features=[["◈","Goal planning","Explore financial goals"],["◎","Investor education","Financial understanding"],["▱","Investment options","Explore product categories"],["✧","Risk awareness","Understand investment risks"],["▤","Resources","Investor information"]];
function Features(){return <section className="features" aria-label="About BAZAARVISTAAR"><div className="wrap facts">{features.map(([symbol,title,copy])=><div className="fact" key={title}><span aria-hidden="true">{symbol}</span><div><strong>{title}</strong><small>{copy}</small></div></div>)}</div></section>}
function tile(index:number){return {"--tile-x":(index%3)*50+"%","--tile-y":Math.floor(index/3)*100+"%"} as CSSProperties}
function ProductArt({index}:{index:number}){return <span aria-hidden="true" className="art" style={tile(index)}/>}
function Comparison({open}:{open:(d:Detail)=>void}){
 const [pair,setPair]=useState<[number,number]>([0,1]);
 function update(column:number,value:number){setPair(old=>{const next:[number,number]=[...old];if(next[1-column]===value)next[1-column]=next[column];next[column]=value;return next})}
 return <div className="compare"><h3>Compare investment approaches</h3><p className="compare-intro">Understand the differences in structure and considerations before discussing a product with a qualified professional.</p><div className="pair">{pair.map((index,col)=><label key={col}>{col===0?"First product":"Second product"}<select value={index} onChange={e=>update(col,Number(e.target.value))}>{products.map((p,i)=><option key={p.slug} value={i}>{p.name}</option>)}</select></label>)}</div><div className="pair" aria-live="polite">{pair.map((index,col)=>{const p=products[index];return <div className="choice" key={col}><b>{p.title}</b><p>{p.summary}</p><p className="comparison-focus">{p.headline}</p><b>Ask before investing</b><p>{p.question}</p><button className="link" onClick={()=>open({kind:"product",index})}>{p.name} →</button></div>})}</div></div>
}
function Products({open}:{open:(d:Detail)=>void}){return <section className="section products" id="products"><div className="wrap"><Reveal><div className="sectionhead"><div><Tag>Traditional &amp; alternative investments</Tag><h2>Our Wealth Products</h2><p className="section-intro">Five complementary product categories at the heart of this illustrative product catalogue. Explore their distinct structures, opportunities and risks.</p></div><div className="product-section-links"><a className="link" href="#ladder">Explore the Wealth Ladder →</a><a className="link" href="#services">Additional services →</a></div></div></Reveal><div className="showcase"><ServiceEcosystem onSelect={i=>open(i<5?{kind:"product",index:i}:{kind:"support",index:i-5})}/></div></div></section>}
function AdditionalServices({open}:{open:(d:Detail)=>void}){const reduce=useReducedMotion();return <section id="services" className="section additional-services"><div className="wrap service-extension"><Reveal><Tag>Beyond the investment portfolio</Tag><h2>Explore more<br/><em>financial services.</em></h2><p>From protecting your family to exploring deposits and market access, discover the other financial services shown in this template.</p><p className="service-note">Product availability, terms and eligibility depend on the provider and applicable requirements.</p></Reveal><div className="service-menu">{additionalServices.map((item,index)=><motion.button key={item.slug} className="service-entry" initial={false} whileInView={reduce?{}:{opacity:[.65,1],y:[14,0]}} viewport={{once:false,amount:.2}} transition={{duration:.45,delay:reduce?0:index*.07}} whileHover={reduce?{}:{y:-4}} whileTap={reduce?{}:{scale:.985}} onClick={()=>open({kind:"support",index})}><span className="service-card-art" aria-hidden="true" style={tile(index)}/><span className="service-entry-copy"><span>{item.theme}</span><strong>{item.name}</strong><small>{item.description}</small></span><span className="service-entry-arrow" aria-hidden="true">↗</span></motion.button>)}</div></div></section>}
const ladder=[["Build","Mutual Funds","Start with a diversified fund."],["Enhance","MF + SIF","Explore specialised strategies."],["Grow","SIF + PMS","Consider an individual portfolio."],["Diversify","PMS + AIF","Explore alternative assets."],["Global","AIF + GIFT City","Look at international markets."]];
function Ladder(){return <section id="ladder" className="section paper"><div className="wrap"><Reveal><Tag>Investment approach</Tag><h2>Illustrative Wealth Ladder</h2><ol className="steps">{ladder.map(([title,product,copy],i)=><li key={title}><span>{String(i+1).padStart(2,"0")}</span><b>{title}</b><strong>{product}</strong><small>{copy}</small></li>)}</ol><p className="note">These combinations illustrate possible investment approaches. Your goals, time horizon, risk tolerance and eligibility determine which products may suit you. You don’t have to move through every step.</p></Reveal></div></section>}
function About(){return <section id="about" className="section"><div className="wrap"><Reveal><Tag>About this template</Tag><h2>Designed for mutual fund distributors.</h2><p className="section-intro">A customizable website demonstration for investor education and financial product information. Client-specific credentials and services must be verified before launch.</p></Reveal></div></section>}
const stories = [
  ["First investment", "I came in with a list of funds. We started with a simpler question. When would I need the money? That changed how I looked at every option."],
  ["Education planning", "My partner and I had different ideas about saving for our daughter’s education. Putting the dates and costs on one page gave us a place to start."],
  ["Retirement planning", "I wanted to know how I’d cover everyday expenses after my last salary. Walking through a typical month made the conversation feel manageable."]
];

function Testimonials(){
 const [paused,setPaused]=useState(false);
 const reduced=useReducedMotion();
 return <section id="testimonials" className="section stories" aria-labelledby="stories-title">
  <div className="wrap"><Tag>Sample testimonials</Tag><h2 id="stories-title">In investors’ words</h2><p>These fictional examples illustrate the template. They are not client endorsements.</p>
  <style>{`
  .stories .ticker-window{overflow:hidden;margin-top:24px;mask-image:linear-gradient(90deg,transparent,#000 5%,#000 95%,transparent)}
  .stories .ticker-track{display:flex;width:max-content;animation:sample-story-ticker 54s linear infinite;will-change:transform}
  .stories .ticker-group{display:flex;gap:18px;padding-right:18px;flex:none}
  .stories .ticker-card{box-sizing:border-box;width:clamp(270px,29vw,410px);padding:22px;border:1px solid #d9bb7e45;border-radius:16px;background:#ffffff08}
  .stories .ticker-card{background:#fffdf8;color:#25332f;border:1px solid #e3e5df;padding:18px;border-radius:12px}.stories .review-head{display:flex;align-items:center;gap:11px}.stories .review-avatar{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;background:#dcebe3;color:#164c3c;font-weight:700;flex:none}.stories .review-name{font-size:14px;font-weight:700;color:#202b27}.stories .review-meta{font-size:11px;color:#59645e;margin-top:3px}.stories .review-stars{color:#986800;letter-spacing:2px;font-size:17px;margin-top:12px}.stories .review-stars small{font-size:10px;letter-spacing:0;color:#59645e;margin-left:8px}.stories .ticker-card blockquote{font:400 14px/1.6 DM,Arial,sans-serif;margin:9px 0 0;color:#35423b}
  .stories .ticker-card figcaption{font-size:12px}
  .stories .ticker-window:hover .ticker-track,.stories .ticker-window:focus-within .ticker-track,.stories .ticker-track[data-paused=true]{animation-play-state:paused}
  .stories .ticker-control{margin-top:14px;background:transparent;color:var(--gold);border:1px solid #d9bb7e65;border-radius:20px;padding:7px 15px;font:inherit;font-size:12px;cursor:pointer}
  @keyframes sample-story-ticker{to{transform:translateX(-50%)}}
  @media(prefers-reduced-motion:reduce){.stories .ticker-track{animation:none;transform:none}.stories .ticker-window{overflow-x:auto;mask-image:none}.stories .ticker-group[aria-hidden=true]{display:none}}
  `}</style>
  <div className="ticker-window" tabIndex={0} aria-label="Sample testimonial cards"><div className="ticker-track" data-paused={paused||!!reduced}>{[0,1].map(copy=><div className="ticker-group" key={copy} aria-hidden={copy===1?true:undefined}>{stories.map(([topic,quote])=><figure className="ticker-card" key={topic}><figcaption className="review-head"><span className="review-avatar" aria-hidden="true">{topic.split(" ").map(w=>w[0]).join("")}</span><span><span className="review-name">{topic}</span><span className="review-meta" style={{display:"block"}}>Fictional reviewer · Sample</span></span></figcaption><div className="review-stars" aria-label="Illustrative five-star rating">★★★★★ <small>Sample rating</small></div><blockquote>{quote}</blockquote></figure>)}</div>)}</div></div>
  {!reduced&&<button className="ticker-control" type="button" aria-pressed={paused} onClick={()=>setPaused(p=>!p)}>{paused?"Play testimonials":"Pause testimonials"}</button>}
  </div>
 </section>
}

function Investor({open}:{open:(d:Detail)=>void}){const [group,setGroup]=useState(0);return <section id="investor" className="section paper"><div className="wrap"><Reveal><Tag>Tools &amp; resources</Tag><h2>Investor Zone</h2><p className="section-intro">Research funds, explore planning calculators and access investor resources.</p></Reveal><div className="tabs" role="group" aria-label="Investor resources">{groups.map(([name],i)=><button key={name} aria-pressed={group===i} onClick={()=>setGroup(i)}>{name}</button>)}
 <button aria-pressed={group===groups.length} onClick={()=>setGroup(groups.length)}>Knowledge Center</button>
 </div>{group===groups.length?<Comparison open={open}/>:<div className="resource-grid" aria-live="polite">{groups[group][1].map(([name,slug])=><span className="resource" key={slug}>{name} · Demo</span>)}</div>}</div></section>}
function Contact(){return <section id="contact" className="contact"><div className="wrap contact-inner"><div><Tag>Template enquiry</Tag><h2>Build your MFD website.</h2><p>This is a design demonstration, not an investment service.</p></div><div className="contact-topic"><a className="btn gold" href="https://bazaarvistaar.in/">Visit BAZAARVISTAAR</a></div></div></section>}
function Footer(){return <footer><div className="wrap"><div className="foothead"><Brand/><div className="footnav">{policyLinks.map(([name,href])=><External href={href} key={name}>{name}</External>)}</div></div><p><b>Mutual Fund investments are subject to market risks, read all scheme related documents carefully.</b></p><p>Illustrative website template only. No investment services, registrations or product availability are represented. Distributor disclosures and credentials must be added and verified before client launch.</p><div className="end">BAZAARVISTAAR · Sample Template for MFDs</div></div></footer>}
function Details({detail,close}:{detail:Detail|null;close:()=>void}){
 const ref=useRef<HTMLDialogElement>(null);
 useEffect(()=>{if(detail&&!ref.current?.open)ref.current?.showModal();if(!detail&&ref.current?.open)ref.current.close()},[detail]);
 let title="",tag="",body:ReactNode=null;
 if(detail?.kind==="product"){const p=products[detail.index];title=p.title;tag="Wealth products";body=<><div className="detail-art"><ProductArt index={detail.index}/></div><h3>{p.headline}</h3><p>{p.description}</p><p>{p.focus}</p><h3>What to check</h3><p>{p.risks}</p></>}
 else if(detail?.kind==="support"){const item=additionalServices[detail.index];title=item.name;tag=item.theme;body=<><div className="detail-art"><span aria-hidden="true" className="art support-art" style={tile(detail.index)}/></div><p>{item.description}</p><h3>What to check</h3><p>{item.consideration}</p></>}
 else if(detail?.kind==="login"){title="Login to Portfolio";tag="Demo";body=<p>Client portal integration is a configurable feature. No login details are collected.</p>}
 else if(detail?.kind==="review"){title="Website enquiry";tag="Demo";body=<p>Contact and appointment integration can be configured for the distributor.</p>}
 return <dialog ref={ref} aria-labelledby="detail-title" onClose={close} onClick={e=>{if(e.target===ref.current)close()}}><div className="dialog-copy"><button className="close" aria-label="Close" onClick={close}>✕</button><Tag>{tag}</Tag><h2 id="detail-title">{title}</h2>{body}</div></dialog>
}
export function Website(){
 const [detail,setDetail]=useState<Detail|null>(null);
 return <><a className="skip" href="#main">Skip to content</a><Header open={setDetail}/><main id="main"><Hero open={setDetail}/><Features/><Products open={setDetail}/><AdditionalServices open={setDetail}/><Ladder/><About/><Testimonials/><Investor open={setDetail}/><Contact/></main><Footer/><Details detail={detail} close={()=>setDetail(null)}/></>
}
