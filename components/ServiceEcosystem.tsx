"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { products, additionalServices } from "./content";

const services = [
  ...products.map(p => ({...p, ring: "inner" as const})),
  ...additionalServices.map(p => ({...p, ring: "outer" as const}))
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
          {services.slice(5).map((p,i) => <g className="ecosystem-spoke" data-active={active===i+5} key={p.slug} style={position(i+5)}>
            <line x1="0" y1="0" x2="350" y2="0" vectorEffect="non-scaling-stroke"/>
            <circle cx="350" cy="0" r="4"/>
          </g>)}
        </g>
        <g transform="translate(500 500)">
          {services.slice(0,5).map((p,i) => <g className="ecosystem-spoke ecosystem-inner-spoke" data-active={active===i} key={p.slug} style={position(i)}>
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
              <span className="ecosystem-art ecosystem-service-art" aria-hidden="true"/>}
          </span><span className="ecosystem-name">{p.name}<span className="ecosystem-arrow" aria-hidden="true"> ↗</span></span></span>
        </a></div>
      </div>)}
    </div>
  </div>;
}
