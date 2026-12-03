"use client";

import { useRef, useState, type PointerEvent } from "react";
import { ab, playgroundIntro, torch, torchSeries } from "@/content/playground";

// Chart space: x 0–100, y 0–50 (SVG stretches to the stage; strokes don't scale).
const MIN = 40;
const MAX = 190;
const px = (i: number) => (i / (torchSeries.length - 1)) * 100;
const py = (v: number) => 48 - ((v - MIN) / (MAX - MIN)) * 44;
const linePath = torchSeries.map((v, i) => `${i ? "L" : "M"}${px(i).toFixed(2)} ${py(v).toFixed(2)}`).join(" ");
const areaPath = `${linePath} L100 50 L0 50 Z`;

// The chart sits inside the stage with insets (see .torch-chart): left/right 3%, top 12%, bottom 8%.
const stageX = (i: number) => 3 + 0.94 * px(i); // % of stage width
const stageY = (i: number) => 12 + 0.8 * ((py(torchSeries[i]) / 50) * 100); // % of stage height
const REVEAL = 0.75; // a note counts as found when the torch centre is within 75% of its radius

function Torch() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [lit, setLit] = useState(false);
  const [found, setFound] = useState<number | null>(null);

  function aim(x: number, y: number) {
    const stage = stageRef.current;
    if (!stage) return;
    stage.style.setProperty("--tx", `${x}px`);
    stage.style.setProperty("--ty", `${y}px`);
    // Which note (if any) is inside the beam
    const r = stage.getBoundingClientRect();
    const radius = parseFloat(getComputedStyle(stage).getPropertyValue("--tr")) || 92;
    let hit: number | null = null;
    torch.notes.forEach((n, i) => {
      const nx = (stageX(n.day) / 100) * r.width;
      const ny = (stageY(n.day) / 100) * r.height;
      if (Math.hypot(nx - x, ny - y) < radius * REVEAL) hit = i;
    });
    setFound(hit);
  }

  function onPointer(e: PointerEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    aim(e.clientX - r.left, e.clientY - r.top);
  }

  function jumpTo(i: number) {
    const stage = stageRef.current;
    if (!stage) return;
    const day = torch.notes[i].day;
    const r = stage.getBoundingClientRect();
    aim((stageX(day) / 100) * r.width, (stageY(day) / 100) * r.height);
  }

  const shown = lit ? torch.notes : found !== null ? [torch.notes[found]] : [];

  return (
    <div className="card play-card">
      <p className="eyebrow">EXPLAIN IT</p>
      <h4 className="play-title">{torch.title}</h4>
      <p className="muted play-hint">{torch.hint}</p>
      <div
        ref={stageRef}
        className={`torch-stage${lit ? " is-lit" : ""}`}
        onPointerMove={onPointer}
        onPointerDown={onPointer}
      >
        <svg className="torch-chart" viewBox="0 0 100 50" preserveAspectRatio="none" aria-hidden="true">
          {[12, 24, 36].map((y) => (
            <line key={y} x1="0" x2="100" y1={y} y2={y} className="torch-grid" />
          ))}
          <path d={areaPath} className="torch-area" />
          <path d={linePath} className="torch-line" />
          {torch.notes.map((n) => (
            <circle key={n.day} cx={px(n.day)} cy={py(torchSeries[n.day])} r="1.1" className="torch-dot" />
          ))}
        </svg>
        {torch.notes.map((n, i) => (
          <span
            key={n.day}
            className={`torch-marker${found === i ? " is-found" : ""}`}
            style={{ left: `${stageX(n.day)}%`, top: `${stageY(n.day)}%` }}
            aria-hidden="true"
          >
            {i + 1}
          </span>
        ))}
        <div className="torch-dark" aria-hidden="true" />
        <svg className="torch-ghost" viewBox="0 0 100 50" preserveAspectRatio="none" aria-hidden="true">
          <path d={linePath} />
        </svg>
      </div>
      <div className="torch-caption" aria-live="polite">
        {shown.length ? (
          <ol>
            {shown.map((n) => (
              <li key={n.day}>
                <span className="torch-caption-n">{torch.notes.indexOf(n) + 1}</span>
                <span>
                  <strong>{n.title}.</strong> {n.body}
                </span>
              </li>
            ))}
          </ol>
        ) : (
          <p className="muted">{torch.idle}</p>
        )}
      </div>
      <div className="play-controls">
        {torch.notes.map((n, i) => (
          <button key={n.day} type="button" className="pill pill-btn" aria-pressed={found === i} onClick={() => jumpTo(i)}>
            {n.title}
          </button>
        ))}
        <button type="button" className="pill pill-btn" aria-pressed={lit} onClick={() => setLit((v) => !v)}>
          {lit ? torch.lightsOff : torch.lightsOn}
        </button>
      </div>
    </div>
  );
}

function AbReadout() {
  const [id, setId] = useState(ab.metrics[0].id);
  const m = ab.metrics.find((x) => x.id === id)!;
  const max = Math.max(m.control, m.variant);
  const delta = ((m.variant - m.control) / m.control) * 100;
  const fmt = (v: number) => (m.unit === "$" ? `$${v.toFixed(2)}` : `${v.toFixed(1)}%`);

  return (
    <div className="card play-card">
      <p className="eyebrow">TEST THE IDEA</p>
      <h4 className="play-title">{ab.title}</h4>
      <p className="muted play-hint">{ab.intro}</p>
      <div className="ab-tabs" role="tablist" aria-label="Metric">
        {ab.metrics.map((x) => (
          <button
            key={x.id}
            type="button"
            role="tab"
            id={`ab-tab-${x.id}`}
            aria-selected={x.id === id}
            aria-controls="ab-panel"
            className="pill pill-btn"
            onClick={() => setId(x.id)}
          >
            {x.label}
          </button>
        ))}
      </div>
      <div id="ab-panel" role="tabpanel" aria-labelledby={`ab-tab-${id}`} className="ab-panel">
        {[
          { name: "Control", v: m.control, cls: "" },
          { name: "Variant", v: m.variant, cls: delta >= 0 ? " is-up" : " is-down" },
        ].map((row) => (
          <div key={row.name} className="ab-row">
            <span className="ab-name">{row.name}</span>
            <span className="ab-track">
              <span className={`ab-bar${row.cls}`} style={{ width: `${(row.v / max) * 100}%` }} />
            </span>
            <span className="ab-val">{fmt(row.v)}</span>
          </div>
        ))}
        <p className={`ab-delta${delta >= 0 ? " is-up" : " is-down"}`}>
          {delta >= 0 ? "+" : "−"}
          {Math.abs(delta).toFixed(0)}% vs control
        </p>
        <p className="ab-verdict" aria-live="polite">
          {m.verdict}
        </p>
      </div>
    </div>
  );
}

export default function Playground() {
  return (
    <div className="playground" data-reveal>
      <div className="playground-head">
        <p className="eyebrow">{playgroundIntro.eyebrow}</p>
        <h3 className="chapter-title">{playgroundIntro.heading}</h3>
        <p className="muted">{playgroundIntro.note}</p>
      </div>
      <div className="playground-grid">
        <Torch />
        <AbReadout />
      </div>
    </div>
  );
}
