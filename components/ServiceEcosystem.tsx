"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { products, source } from "./content";

const phase = (index: number) => (index * 360 / products.length - 90) + "deg";
const artPosition = (index: number) => ({
  "--phase": phase(index),
  "--index": index,
  "--tile-x": (index % 3 * 50) + "%",
  "--tile-y": (Math.floor(index / 3) * 100) + "%",
}) as CSSProperties;

export function ServiceEcosystem() {
  // Use the same initial value in the HTML and first client render.
  // The actual preference is read after hydration, before an in-view orbit runs.
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);
  const stage = useRef<HTMLDivElement>(null);
  const [manualPause, setManualPause] = useState<boolean | null>(null);
  const [inView, setInView] = useState(false);
  const [hover, setHover] = useState(false);
  const [hovered, setHovered] = useState<number | null>(null);
  const [focused, setFocused] = useState<number | null>(null);

  useEffect(() => {
    const node = stage.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.15 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const paused = manualPause ?? Boolean(reduced);
  const active = focused ?? hovered;
  const running = inView && !paused && !hover && focused === null;

  return (
    <div className="service-ecosystem">
      <div
        ref={stage}
        className="ecosystem-stage"
        data-visible={inView}
        data-running={running}
        onPointerEnter={e => { if (e.pointerType === "mouse") setHover(true); }}
        onPointerLeave={() => { setHover(false); setHovered(null); }}
        onBlurCapture={e => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(null); }}
        role="group"
        aria-label="BPN wealth products, rotating investment ecosystem"
      >
        <svg className="ecosystem-tracks" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">
          <ellipse className="ecosystem-track-secondary" cx="500" cy="500" rx="395" ry="345" />
          <ellipse className="ecosystem-track-primary" cx="500" cy="500" rx="370" ry="320" />
          <ellipse className="ecosystem-track-inner" cx="500" cy="500" rx="332" ry="287" />
          <g transform="translate(500 500) scale(1 .864864864865)">
            {products.map((p, i) => (
              <g className="ecosystem-spoke" key={p.slug} data-active={active === i} style={artPosition(i)}>
                <line x1="0" y1="0" x2="370" y2="0" vectorEffect="non-scaling-stroke" />
                <circle cx="370" cy="0" r="5" />
              </g>
            ))}
          </g>
        </svg>
        <div className="ecosystem-hub" role="img" aria-label="Official BPN Fincap logo">
          <span className="ecosystem-hub-ring" aria-hidden="true" />
          <span className="ecosystem-sphere" aria-hidden="true"><span className="ecosystem-logo" /></span>
        </div>
        {products.map((p, i) => (
          <div className="ecosystem-position" key={p.slug} style={artPosition(i)} data-active={active === i}>
            <div className="ecosystem-upright-frame">
              <a
                className="ecosystem-link"
                href={source + p.slug + "/"}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={p.name + " – " + (p.title === p.name ? "visit product page" : p.title) + " (opens in new tab)"}
                onPointerEnter={e => { if (e.pointerType === "mouse") setHovered(i); }}
                onPointerLeave={() => setHovered(null)}
                onFocus={() => setFocused(i)}
              >
                <span className="ecosystem-entry">
                  <span className="ecosystem-float"><span className="ecosystem-art" aria-hidden="true" /></span>
                  <span className="ecosystem-name">{p.name}<span aria-hidden="true" className="ecosystem-arrow"> ↗</span></span>
                </span>
              </a>
            </div>
          </div>
        ))}
      </div>
      <button className="orbit-control" aria-pressed={paused} onClick={() => setManualPause(!paused)}>
        <span aria-hidden="true">{paused ? "▶" : "Ⅱ"}</span> {paused ? "Play rotation" : "Pause rotation"}
      </button>
    </div>
  );
}
