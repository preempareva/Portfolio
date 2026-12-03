"use client";

import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { prefersReducedMotion } from "@/lib/motion";

type Shard = { points: string; cx: number; cy: number };
type Phase = "hidden" | "intact" | "cracked" | "shattering" | "gone";

const STORE_KEY = "glass-broken";
const RAYS = 16;
const RINGS = [0.07, 0.2, 0.42, 2]; // fractions of the pane diagonal

// Radial shatter pattern around the impact point: rays × rings, with jitter so it looks random.
function shatter(w: number, h: number, ix: number, iy: number): { shards: Shard[]; cracks: string[] } {
  const d = Math.hypot(w, h);
  const step = (Math.PI * 2) / RAYS;
  const angles = Array.from({ length: RAYS }, (_, i) => i * step + (Math.random() - 0.5) * step * 0.6);
  const radii = RINGS.map((f) => angles.map(() => f * d * (0.82 + Math.random() * 0.36)));
  const pt = (ring: number, ray: number) => {
    const a = angles[ray % RAYS];
    const r = ring < 0 ? 0 : radii[ring][ray % RAYS];
    return [ix + Math.cos(a) * r, iy + Math.sin(a) * r];
  };
  const shards: Shard[] = [];
  for (let k = 0; k < RINGS.length; k++) {
    for (let j = 0; j < RAYS; j++) {
      const poly = k === 0 ? [pt(-1, j), pt(0, j), pt(0, j + 1)] : [pt(k - 1, j), pt(k, j), pt(k, j + 1), pt(k - 1, j + 1)];
      const cx = poly.reduce((s, p) => s + p[0], 0) / poly.length;
      const cy = poly.reduce((s, p) => s + p[1], 0) / poly.length;
      shards.push({ points: poly.map((p) => `${p[0].toFixed(1)}px ${p[1].toFixed(1)}px`).join(", "), cx, cy });
    }
  }
  const cracks = angles.map((_, j) => {
    const pts = [[ix, iy], ...RINGS.slice(0, 3).map((_, k) => pt(k, j))];
    return pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ");
  });
  return { shards, cracks };
}

/** Covers its children with a pane of glass; click or press it to shatter and reveal them. */
export default function GlassBreak({ children, label }: { children: ReactNode; label: string }) {
  const zoneRef = useRef<HTMLDivElement>(null);
  const shardLayer = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<Phase>("hidden");
  const [revealed, setRevealed] = useState(false);
  const [pattern, setPattern] = useState<{ shards: Shard[]; cracks: string[]; w: number; h: number } | null>(null);

  // Only show the pane once JS runs, and not again in the same session once broken.
  useEffect(() => {
    let broken = false;
    try {
      broken = sessionStorage.getItem(STORE_KEY) === "1";
    } catch {}
    setPhase(broken ? "gone" : "intact");
  }, []);

  function smash(e: MouseEvent<HTMLButtonElement>) {
    if (phase !== "intact" || !zoneRef.current) return;
    try {
      sessionStorage.setItem(STORE_KEY, "1");
    } catch {}
    const r = e.currentTarget.getBoundingClientRect();
    // Keyboard activation reports 0,0: hit the middle instead.
    const fromPointer = e.detail > 0;
    const ix = fromPointer ? e.clientX - r.left : r.width / 2;
    const iy = fromPointer ? e.clientY - r.top : r.height / 2;
    setRevealed(true);
    if (prefersReducedMotion()) {
      setPhase("gone");
      return;
    }
    setPattern({ ...shatter(r.width, r.height, ix, iy), w: r.width, h: r.height });
    setPhase("cracked");
    window.setTimeout(() => setPhase("shattering"), 220);
  }

  // Fling the shards once they're on screen.
  useEffect(() => {
    if (phase !== "shattering" || !pattern || !shardLayer.current) return;
    const zone = zoneRef.current;
    zone?.setAttribute("data-shake", "");
    const els = Array.from(shardLayer.current.children) as HTMLElement[];
    const ix = pattern.w / 2;
    let longest = 0;
    els.forEach((el, i) => {
      const s = pattern.shards[i];
      const dx = s.cx - ix;
      const dist = Math.hypot(dx, s.cy - pattern.h / 2);
      const dur = 900 + Math.random() * 600;
      const delay = Math.min(160, dist * 0.25);
      longest = Math.max(longest, dur + delay);
      el.animate(
        [
          { transform: "translate(0,0) rotate(0deg)", opacity: 1 },
          {
            transform: `translate(${dx * (0.6 + Math.random())}px, ${180 + Math.random() * 420}px) rotate(${(Math.random() - 0.5) * 140}deg)`,
            opacity: 0,
          },
        ],
        { duration: dur, delay, easing: "cubic-bezier(0.4, 0, 0.9, 0.6)", fill: "forwards" }
      );
    });
    const t1 = window.setTimeout(() => zone?.removeAttribute("data-shake"), 400);
    const t2 = window.setTimeout(() => setPhase("gone"), longest + 50);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [phase, pattern]);

  return (
    <div
      ref={zoneRef}
      className={`glass-zone${phase === "intact" || phase === "cracked" ? " is-covered" : ""}${revealed ? " is-revealed" : ""}`}
    >
      {/* Content under intact glass can't be clicked or tabbed into; the pane's label names what it hides. */}
      <div className="glass-content" inert={phase === "intact" || phase === "cracked"}>
        {children}
      </div>
      {phase === "intact" || phase === "cracked" ? (
        <button type="button" className={`glass-pane${phase === "cracked" ? " is-cracked" : ""}`} onClick={smash} aria-label={label}>
          <span className="glass-copy" aria-hidden="true">
            <span className="eyebrow">IN CASE OF A GOOD IDEA</span>
            <span className="glass-title">BREAK GLASS</span>
            <span className="glass-hint">Click or tap the glass</span>
          </span>
          {phase === "cracked" && pattern ? (
            <svg className="glass-cracks" viewBox={`0 0 ${pattern.w} ${pattern.h}`} aria-hidden="true">
              {pattern.cracks.map((d, i) => (
                <path key={i} d={d} />
              ))}
            </svg>
          ) : null}
        </button>
      ) : null}
      {phase === "shattering" && pattern ? (
        <div className="glass-shards" ref={shardLayer} aria-hidden="true">
          {pattern.shards.map((s, i) => (
            <span key={i} className="glass-shard" style={{ clipPath: `polygon(${s.points})` }} />
          ))}
        </div>
      ) : null}
    </div>
  );
}
