"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { groups, people, products, source } from "./content";

type Detail = { kind: "product" | "team"; index: number } | {kind:"login" | "review"};
const reviewEmail = "mailto:services@bpnfincap.com";
const phone = "tel:+919839125533";
const portfolio = "https://bpnfincap.investwell.app/";
const policyLinks = [
 ["Disclaimer", source+"disclaimer/"],["Disclosure",source+"disclosure/"],["Privacy Policy",source+"privacy-policy/"],["SID / SAI / KIM","https://www.sebi.gov.in/filings/mutual-funds.html"],["Code of Conduct","https://resources.investwellonline.com/due-diligence/AMFI_Code-of-Conduct.pdf"],["SEBI Circulars","https://www.sebi.gov.in/sebiweb/home/HomeAction.do?doListing=yes&sid=1&smid=0&ssid=7"]
] as const;

function External({href,children,className=""}:{href:string;children:ReactNode;className?:string}){
 return <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children} <span aria-hidden="true">↗</span></a>
}
function Brand(){return <a href="#home" aria-label="BPN Fincap home" className="brand"><svg aria-hidden="true" viewBox="0 0 52 54" width="46" height="48"><g fill="#c29650"><path d="M26 0Q15 11 26 24 37 11 26 0M6 9Q9 23 24 27 21 12 6 9M46 9Q43 23 28 27 31 12 46 9"/></g><path fill="currentColor" d="M1 20Q19 24 24 37 9 35 1 20M51 20Q33 24 28 37 43 35 51 20M1 33Q19 36 24 47 6 46 1 33M51 33Q33 36 28 47 46 46 51 33M26 27 29 52H23Z"/></svg><span>BPN<small>FINCAP</small></span></a>}
function Tag({children}:{children:ReactNode}){return <div className="tag">{children}</div>}
function Reveal({children}:{children:ReactNode}){
 const reduce=useReducedMotion();
 return <motion.div initial={false} whileInView={reduce?{}:{opacity:[0.72,1],y:[10,0]}} viewport={{amount:0.15,once:false}} transition={{duration:.45}}>{children}</motion.div>
}
function Header({open}:{open:(d:Detail)=>void}){
 const [menu,setMenu]=useState(false);
 useEffect(()=>{const listener=(e:KeyboardEvent)=>{if(e.key==="Escape")setMenu(false)};window.addEventListener("keydown",listener);return()=>window.removeEventListener("keydown",listener)},[]);
 return <><div className="top"><div className="wrap top-inner"><span><span className="long-reg">AMFI Registered Mutual Fund &amp; SIF Distributor · </span>ARN 112902 <span className="long-reg">| APMI Registered PMS Distributor · </span><span className="short-reg"> · </span>APRN08871</span><div className="top-contact"><a href={reviewEmail}>services@bpnfincap.com</a><a href={phone}>+91 98391 25533</a></div></div></div>
 <header><div className="wrap header-inner"><Brand/><nav id="navigation" className={menu?"open":""} aria-label="Main navigation">
 {[[ "Home","#home"],["About Us","#about"],["Wealth Products","#products"],["Investor Zone","#investor"],["Contact Us","#contact"]].map(([label,href])=><a href={href} key={href} onClick={()=>setMenu(false)}>{label}</a>)}
 </nav><button className="btn login" onClick={()=>{setMenu(false);open({kind:"login"})}}>Client Login ↗</button><button type="button" className="hamb" aria-label={menu?"Close navigation":"Open navigation"} aria-expanded={menu} aria-controls="navigation" onClick={()=>setMenu(!menu)}>{menu?"✕":"☰"}</button></div></header></>
}
function Hero({open}:{open:(d:Detail)=>void}){
 const reduce=useReducedMotion();
 return <section className="hero" id="home"><motion.div className="hero-image" aria-hidden="true" initial={{scale:1}} animate={{scale:reduce?1:1.045}} transition={{duration:3.8,ease:"easeOut"}}/><div className="wrap hero-inner"><div><Tag>Wealth &amp; Alternatives</Tag><h1>Building, Growing &amp;<br/><em>Protecting Wealth.</em></h1><p>Explore mutual funds, managed portfolios and alternative investments with BPN Fincap.</p><div className="actions flex flex-wrap gap-3"><button className="btn gold" onClick={()=>open({kind:"review"})}>Request a Review</button><a className="btn outline" href="#products">Explore Products →</a></div></div></div></section>
}
const features=[["◈","Since 2009","A legacy of trust"],["◎","Client First","Your goals, our priority"],["▱","Multi-Product","Diverse investment options"],["✧","Experienced Team","30+ years of financial expertise"],["▤","Transparency","Clear, regular reporting"]];
function Features(){return <section className="features" aria-label="About BPN Fincap"><div className="wrap facts">{features.map(([symbol,title,copy])=><div className="fact" key={title}><span aria-hidden="true">{symbol}</span><div><strong>{title}</strong><small>{copy}</small></div></div>)}</div></section>}
function ProductArt({index}:{index:number}){return <span aria-hidden="true" className="art" style={{"--i":index} as CSSProperties}/>}
function Orbit({open}:{open:(d:Detail)=>void}){
 const reduced=useReducedMotion();
 const root=useRef<HTMLDivElement>(null);
 const [paused,setPaused]=useState<boolean|null>(null);
 const [hover,setHover]=useState(false);
 const [focus,setFocus]=useState(false);
 const [visible,setVisible]=useState(false);
 const animationPaused=paused??Boolean(reduced);
 useEffect(()=>{const node=root.current;if(!node)return;const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting));observer.observe(node);return()=>observer.disconnect()},[]);
 const rotation=animationPaused||hover||focus||!visible?"paused":"running";
 return <div><div ref={root} className="orbit" style={{"--rotation":rotation} as CSSProperties}
 onPointerEnter={()=>setHover(true)} onPointerLeave={()=>setHover(false)} onFocusCapture={()=>setFocus(true)} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget as Node|null))setFocus(false)}}>
 <div className="orbit-lines" aria-hidden="true"/><div className="hub"><b>BPN</b><small>FINCAP</small></div>
 <div className="rotor">{products.map((p,i)=><div className="orbit-arm" key={p.slug} style={{"--angle":(i*72-90)+"deg"} as CSSProperties}><button className="orbit-item" onClick={()=>open({kind:"product",index:i})}><ProductArt index={i}/><span>{p.name} ↗</span></button></div>)}</div>
 </div><button className="orbit-control" aria-pressed={animationPaused} onClick={()=>setPaused(!animationPaused)}>{animationPaused?"Play rotation":"Pause rotation"}</button></div>
}
function Comparison({open}:{open:(d:Detail)=>void}){
 const [pair,setPair]=useState<[number,number]>([0,1]);
 function update(column:number,value:number){setPair(old=>{const next:[number,number]=[...old];if(next[1-column]===value)next[1-column]=next[column];next[column]=value;return next})}
 return <div className="compare"><h3>Compare investments</h3><div className="pair">{pair.map((index,col)=><label key={col}>{col===0?"First product":"Second product"}<select value={index} onChange={e=>update(col,Number(e.target.value))}>{products.map((p,i)=><option key={p.slug} value={i}>{p.name}</option>)}</select></label>)}</div><div className="pair" aria-live="polite">{pair.map((index,col)=>{const p=products[index];return <div className="choice" key={col}><b>{p.title}</b><p>{p.summary}</p><b>Ask before investing</b><p>{p.question}</p><button className="link" onClick={()=>open({kind:"product",index})}>{p.name} →</button></div>})}</div></div>
}
function Products({open}:{open:(d:Detail)=>void}){return <section className="section products" id="products"><div className="wrap"><Reveal><div className="sectionhead"><div><Tag>Investment options</Tag><h2>Our Wealth Products</h2></div><a className="link" href="#ladder">Explore the BPN Wealth Ladder →</a></div></Reveal><div className="showcase"><Orbit open={open}/><Comparison open={open}/></div></div></section>}
const ladder=[["Build","Mutual Funds","Start with a diversified fund."],["Enhance","MF + SIF","Explore specialised strategies."],["Grow","SIF + PMS","Consider an individual portfolio."],["Diversify","PMS + AIF","Explore alternative assets."],["Global","AIF + GIFT City","Look at international markets."]];
function Ladder(){return <section id="ladder" className="section paper"><div className="wrap"><Reveal><Tag>Investment approach</Tag><h2>The BPN Wealth Ladder</h2><ol className="steps">{ladder.map(([title,product,copy],i)=><li key={title}><span>{String(i+1).padStart(2,"0")}</span><b>{title}</b><strong>{product}</strong><small>{copy}</small></li>)}</ol><p className="note">These combinations illustrate BPN’s approach. Your goals, time horizon, risk tolerance and eligibility determine which products may suit you. You don’t have to move through every step.</p></Reveal></div></section>}
function About({open}:{open:(d:Detail)=>void}){return <section id="about" className="section"><div className="wrap"><Reveal><div className="story"><div><Tag>About us</Tag><h2>From Lucknow,<br/><em>since July 2009.</em></h2></div><div><p>The late Shri B.P. Nigam founded BPN Fincap Private Limited in July 2009 to help more people in India understand financial products and make informed decisions.</p><p>Today, the Lucknow team works in financial services and investment distribution, continuing the founder’s focus on financial literacy.</p><div className="flex flex-wrap gap-5"><External className="link" href={source+"about-us/"}>Company story</External><External className="link" href={source+"awards-achievements/"}>Awards &amp; Achievements</External></div></div></div></Reveal><div id="team"><Reveal><Tag>Our people</Tag><h2>Meet the team</h2><div className="teamgrid">{people.map(([initial,name,role],i)=><button className="profile" key={name} onClick={()=>open({kind:"team",index:i})}><span className="avatar">{initial}</span><b>{name}</b><small>{role}</small><span className="profile-arrow" aria-hidden="true">→</span></button>)}</div></Reveal></div></div></section>}
function Investor(){const [group,setGroup]=useState(0);return <section id="investor" className="section paper"><div className="wrap"><Reveal><Tag>Tools &amp; resources</Tag><h2>Investor Zone</h2></Reveal><div className="tabs" role="group" aria-label="Investor resources">{groups.map(([name],i)=><button key={name} aria-pressed={group===i} onClick={()=>setGroup(i)}>{name}</button>)}</div><div className="resource-grid" aria-live="polite">{groups[group][1].map(([name,slug])=><External className="resource" key={slug} href={source+slug+"/"}>{name}</External>)}</div></div></section>}
function Contact(){return <section id="contact" className="contact"><div className="wrap contact-inner"><div><Tag>Contact us</Tag><h2>Schedule a wealth review</h2><address>BPN Fincap Pvt. Ltd.<br/>3/348 Vishal Khand, Gomti Nagar, Lucknow 226010, U.P.</address></div><div className="flex flex-col gap-3"><a className="btn gold" href={phone}>+91 98391 25533</a><a className="btn outline" href={reviewEmail}>services@bpnfincap.com</a></div></div></section>}
function Footer(){return <footer><div className="wrap"><div className="foothead"><Brand/><div className="footnav">{policyLinks.map(([name,href])=><External href={href} key={name}>{name}</External>)}</div></div><div className="regs"><div><b>AMFI Registered Mutual Fund Distributor</b>ARN 112902<br/>Registered 19/07/2016 · Valid until 20/07/2028</div><div><b>AMFI Registered SIF Distributor</b>ARN 112902<br/>Registered 20/01/2026 · Valid until 19/01/2029</div><div><b>APMI Registered PMS Distributor</b>APRN08871<br/>Registered 05/07/2025 · Valid until 04/07/2028</div></div><p><b>Mutual Fund investments are subject to market risks, read all scheme related documents carefully.</b> Returns and the achievement of investment objectives are not guaranteed. Past performance may not continue. Check exit loads and the total expense ratio before investing.</p><p>BPN Fincap distributes regular mutual fund plans only. It earns a trail commission and discloses this to clients at the time of investment. Direct plans have lower expenses and pay no distributor commission. BPN does not offer direct plans.</p><div className="end"><span>Independent design preview by BAZAARVISTAAR · For demonstration only</span><External href={source}>Details as published by BPN Fincap Pvt. Ltd.</External></div></div></footer>}
function Details({detail,close}:{detail:Detail|null;close:()=>void}){
 const ref=useRef<HTMLDialogElement>(null);
 useEffect(()=>{if(detail&&!ref.current?.open)ref.current?.showModal();if(!detail&&ref.current?.open)ref.current.close()},[detail]);
 let title="",tag="",body:ReactNode=null;
 if(detail?.kind==="product"){const p=products[detail.index];title=p.title;tag="Wealth products";body=<><div className="detail-art"><ProductArt index={detail.index}/></div><p>{p.description}</p><h3>What to check</h3><p>{p.risks}</p><External className="btn" href={source+p.slug+"/"}>View on BPN Fincap</External></>}
 else if(detail?.kind==="team"){const [,name,role,bio]=people[detail.index];title=name;tag=role;body=<><p>{bio}</p><External className="link" href={source+"our-team/"}>Team profiles at BPN</External></>}
 else if(detail?.kind==="login"){title="Login to Portfolio";tag="Client access";body=<><p>This independent demo does not collect login details. Continue to BPN Fincap’s external Investwell portal to access your account.</p><p>bpnfincap.investwell.app</p><External className="btn" href={portfolio}>Continue to Investwell</External></>}
 else if(detail?.kind==="review"){title="Schedule a Wealth Review";tag="Contact BPN Fincap";body=<><p>Call or email the Lucknow office with a preferred date and time. BPN will need to confirm your appointment.</p><div className="flex flex-col gap-3"><a href={phone} className="btn">+91 98391 25533</a><a href={reviewEmail} className="btn">services@bpnfincap.com</a></div></>}
 return <dialog ref={ref} aria-labelledby="detail-title" onClose={close} onClick={e=>{if(e.target===ref.current)close()}}><div className="dialog-copy"><button className="close" aria-label="Close" onClick={close}>✕</button><Tag>{tag}</Tag><h2 id="detail-title">{title}</h2>{body}</div></dialog>
}
export function Website(){
 const [detail,setDetail]=useState<Detail|null>(null);
 return <><a className="skip" href="#main">Skip to content</a><div className="preview-notice">Independent website design preview · <External href={source}>Visit official BPN website</External></div><Header open={setDetail}/><main id="main"><Hero open={setDetail}/><Features/><Products open={setDetail}/><Ladder/><About open={setDetail}/><Investor/><Contact/></main><Footer/><Details detail={detail} close={()=>setDetail(null)}/></>
}
