"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { products, additionalServices } from "./content";

const services = [
  ...products.map((p, i) => ({...p, ring: "inner" as const, art: i})),
  ...additionalServices.map((p, i) => ({...p, ring: "outer" as const, art: i}))
];
const position = (index: number) => {
  const outer = index >= products.length;
  const slot = outer ? index - products.length : index;
  return {
    "--phase": (slot * 72 - 90 + (outer ? 36 : 0)) + "deg",
    "--index": index,
    "--tile-x": (slot % 3 * 50) + "%",
    "--tile-y": (Math.floor(slot / 3) * 100) + "%"
  } as CSSProperties;
};

export function ServiceArtwork({index,instance="orbit"}:{index:number;instance?:string}) {
  const metal = "bv-metal-"+instance+"-"+index;
  const emerald = "bv-emerald-"+instance+"-"+index;
  const base = <><ellipse cx="50" cy="77" rx="29" ry="8" fill="#041d1e" opacity=".65" /><ellipse cx="50" cy="72" rx="28" ry="8" fill="#c6a767" opacity=".65" /></>;
  let art;
  switch(index) {
    case 0: // Family protection: dimensional shield.
      art=<><path d="M50 12 L77 23 V45 C77 65 64 78 50 88 C36 78 23 65 23 45 V23Z" fill={"url(#"+emerald+")"} stroke="#e6ca84" strokeWidth="3"/><path d="M50 20 L69 28 V44 C69 57 61 69 50 77 C39 69 31 57 31 44 V28Z" fill="none" stroke="#fff1b7" strokeWidth="1.3" opacity=".9"/><path d="M37 47 L46 56 L65 36" stroke="#e9d69c" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none"/></>;
      break;
    case 1: // Fixed deposits: stack of metallic coins and vault.
      art=<>{base}<rect x="27" y="32" width="45" height="38" rx="4" fill={"url(#"+metal+")"} stroke="#f5d995" strokeWidth="2"/><rect x="32" y="36" width="35" height="29" rx="3" fill={"url(#"+emerald+")"} stroke="#d8be7f"/><circle cx="49.5" cy="50" r="10" stroke="#e9d198" strokeWidth="2" fill="none"/><circle cx="49.5" cy="50" r="3" fill="#f2dfac"/><path d="M49.5 40 V60 M39.5 50 H59.5" stroke="#e9d198" strokeWidth="1.4"/></>;
      break;
    case 2: // Listed markets: luminous candlestick graph.
      art=<>{base}<path d="M19 72 L34 61 L47 66 L63 39 L79 22" stroke="#f7dd91" strokeWidth="3" fill="none" strokeLinecap="round"/><path d="M19 72 L34 61 L47 66 L63 39 L79 22 L79 73 L19 73Z" fill={"url(#"+emerald+")"} opacity=".35"/><path d="M31 28 V61 M45 34 V67 M60 19 V59 M74 14 V43" stroke="#c2e8d3" strokeWidth="2"/><rect x="27" y="37" width="8" height="17" rx="2" fill={"url(#"+metal+")"}/><rect x="41" y="47" width="8" height="14" rx="2" fill="#54bca7"/><rect x="56" y="28" width="8" height="19" rx="2" fill={"url(#"+metal+")"}/><rect x="70" y="19" width="8" height="17" rx="2" fill="#54bca7"/></>;
      break;
    case 3: // Commodity trading: stacked gold bars.
      art=<>{base}<path d="M18 57 L30 43 H57 L65 57 L57 71 H27Z" fill={"url(#"+metal+")"} stroke="#ffdf98" strokeWidth="1.5"/><path d="M41 47 L53 32 H80 L87 47 L77 61 H50Z" fill={"url(#"+metal+")"} stroke="#ffdf98" strokeWidth="1.5"/><path d="M30 43 L27 71 M57 43 L57 71 M53 32 L50 61 M80 32 L77 61" stroke="#806337" opacity=".5"/><path d="M18 57 H65 M41 47 H87" stroke="#fff6c4" opacity=".55"/></>;
      break;
    default: // Currency trading: globe and currency exchange.
      art=<><circle cx="50" cy="49" r="29" fill={"url(#"+emerald+")"} stroke="#d9c586" strokeWidth="2"/><ellipse cx="50" cy="49" rx="12" ry="29" fill="none" stroke="#93c6af" strokeWidth="1.5"/><path d="M21 49 H79 M28 35 H72 M28 63 H72" stroke="#93c6af" strokeWidth="1.5"/><circle cx="69" cy="70" r="14" fill={"url(#"+metal+")"} stroke="#fff4c1"/><text x="69" y="75" fontSize="17" fontWeight="800" textAnchor="middle" fill="#194a41">₹</text><circle cx="29" cy="27" r="12" fill={"url(#"+metal+")"} stroke="#fff4c1"/><text x="29" y="32" fontSize="17" fontWeight="800" textAnchor="middle" fill="#194a41">$</text></>;
  }
  return <svg className="ecosystem-service-svg" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id={metal} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff3bd"/><stop offset=".45" stopColor="#caa459"/><stop offset=".72" stopColor="#836a3d"/><stop offset="1" stopColor="#e6cf86"/></linearGradient>
      <radialGradient id={emerald} cx=".3" cy=".25" r=".85"><stop stopColor="#95d3b7"/><stop offset=".28" stopColor="#3a927b"/><stop offset=".7" stopColor="#13544c"/><stop offset="1" stopColor="#062b30"/></radialGradient>
      <radialGradient id={"bv-bg-"+instance+"-"+index} cx=".3" cy=".2" r=".9"><stop stopColor="#315f53"/><stop offset=".55" stopColor="#0d423d"/><stop offset="1" stopColor="#04252b"/></radialGradient>
    </defs>
    <circle cx="50" cy="50" r="48" fill={"url(#bv-bg-"+instance+"-"+index+")"}/>
    <ellipse cx="33" cy="23" rx="23" ry="13" fill="#e0fff4" opacity=".08" />
    {art}
    <circle cx="50" cy="50" r="46.5" fill="none" stroke="#f5d9a1" strokeWidth=".8" opacity=".5"/>
  </svg>;
}

export function ServiceEcosystem({onSelect}:{onSelect:(index:number)=>void}) {
  const [reduced, setReduced] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [hover, setHover] = useState(false);
  const [hovered, setHovered] = useState<number | null>(null);
  const [focused, setFocused] = useState<number | null>(null);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);
  useEffect(() => {
    const node = stage.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {threshold: 0.15});
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const active = focused ?? hovered;
  const running = inView && !reduced && !hover && focused === null;
  return <div className="service-ecosystem">
    <div ref={stage} className="ecosystem-stage" role="group"
      aria-label="BAZAARVISTAAR ten-service, dual-ring wealth ecosystem"
      data-visible={inView} data-running={running}
      onPointerEnter={e => {if(e.pointerType==="mouse")setHover(true);}}
      onPointerLeave={() => {setHover(false);setHovered(null);}}
      onBlurCapture={e => {if(!e.currentTarget.contains(e.relatedTarget as Node|null))setFocused(null);}}
    >
      <svg className="ecosystem-tracks" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">
        <ellipse className="ecosystem-track-secondary" cx="500" cy="500" rx="379" ry="358"/>
        <ellipse className="ecosystem-track-primary" cx="500" cy="500" rx="350" ry="330"/>
        <ellipse className="ecosystem-track-inner" cx="500" cy="500" rx="200" ry="200"/>
        <g transform="translate(500 500) scale(1 .942857142857)">
          {services.slice(5).map((p, i) => <g className="ecosystem-spoke" data-active={active===i+5} key={p.slug} style={position(i+5)}>
            <line x1="0" y1="0" x2="350" y2="0" vectorEffect="non-scaling-stroke"/>
            <circle cx="350" cy="0" r="4"/>
          </g>)}
        </g>
        <g transform="translate(500 500)">
          {services.slice(0,5).map((p, i) => <g className="ecosystem-spoke ecosystem-inner-spoke" data-active={active===i} key={p.slug} style={position(i)}>
            <line x1="0" y1="0" x2="200" y2="0" vectorEffect="non-scaling-stroke"/>
            <circle cx="200" cy="0" r="4"/>
          </g>)}
        </g>
      </svg>
      <div className="ecosystem-hub" role="img" aria-label="BAZAARVISTAAR company logo">
        <span className="ecosystem-hub-ring" aria-hidden="true"/>
        <span className="ecosystem-sphere" aria-hidden="true"><span className="ecosystem-logo">BV</span></span>
      </div>
      {services.map((p,i) => <div key={p.slug} className={"ecosystem-position ecosystem-"+p.ring} style={position(i)} data-active={active===i}>
        <div className="ecosystem-upright-frame"><a className="ecosystem-link"
          href="#products" onClick={e=>{e.preventDefault();onSelect(i);}}
          aria-label={p.name+" service details"}
          onPointerEnter={e => {if(e.pointerType==="mouse")setHovered(i);}}
          onPointerLeave={() => setHovered(null)}
          onFocus={() => setFocused(i)}
        >
          <span className="ecosystem-entry"><span className="ecosystem-float">
            {p.ring==="inner"?<span className="ecosystem-art" aria-hidden="true"/>:
              <span className="ecosystem-art ecosystem-service-art"><ServiceArtwork index={p.art}/></span>}
          </span><span className="ecosystem-name">{p.name}<span className="ecosystem-arrow" aria-hidden="true"> ↗</span></span></span>
        </a></div>
      </div>)}
    </div>
  </div>;
}
