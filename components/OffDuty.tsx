"use client";

import { useEffect, useRef, useState } from "react";
import { offDuty, offDutyIntro } from "@/content/offDuty";
import { prefersReducedMotion } from "@/lib/motion";
import { toast } from "@/lib/toast";
import SectionHeading from "./SectionHeading";

function CardText({ category, title, body, hint }: { category: string; title: string; body: string; hint: string }) {
  return (
    <div className="od-text">
      <p className="eyebrow">{category}</p>
      <h3 className="od-title">{title}</h3>
      <p className="muted">
        {body} <span className="od-hint">{hint}</span>
      </p>
    </div>
  );
}

function Wheel({ cx }: { cx: number }) {
  return (
    <g className="wheel" style={{ transformOrigin: `${cx}px 120px` }}>
      <circle cx={cx} cy="120" r="30" fill="none" stroke="currentColor" strokeWidth="5" />
      {[0, 45, 90, 135].map((a) => (
        <line
          key={a}
          x1={cx - 28}
          y1="120"
          x2={cx + 28}
          y2="120"
          stroke="currentColor"
          strokeWidth="2"
          transform={`rotate(${a} ${cx} 120)`}
        />
      ))}
      <circle cx={cx} cy="120" r="4" fill="currentColor" />
    </g>
  );
}

function BikeCard() {
  const c = offDuty.bike;
  const [rolling, setRolling] = useState(false);
  useEffect(() => {
    if (!rolling) return;
    const t = setTimeout(() => setRolling(false), 1600);
    return () => clearTimeout(t);
  }, [rolling]);
  return (
    <li className={`card od-card od-bike${rolling ? " is-rolling" : ""}`} data-reveal>
      <button type="button" className="od-art" onClick={() => setRolling(true)} aria-label="Roll the bike">
        <svg viewBox="0 0 320 170" aria-hidden="true">
          <Wheel cx={80} />
          <Wheel cx={240} />
          <path d="M80 120 L130 80 L200 80 L240 120" fill="none" stroke="currentColor" strokeWidth="5" strokeLinejoin="round" />
          <path d="M130 80 L150 112 L200 112 L200 80" fill="none" stroke="currentColor" strokeWidth="4" />
          <path d="M118 70 Q150 52 196 66 L192 82 L124 82 Z" className="fill-red" />
          <path d="M196 66 L214 50 L232 52" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
          <path d="M96 66 L124 70" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        </svg>
      </button>
      <CardText {...c} />
    </li>
  );
}

function F1Card() {
  const c = offDuty.f1;
  const [lit, setLit] = useState(0);
  const [phase, setPhase] = useState<"idle" | "running" | "go">("idle");
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  function start() {
    if (phase === "running") return;
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setPhase("running");
    setLit(0);
    const step = prefersReducedMotion() ? 250 : 650;
    for (let i = 1; i <= 5; i++) timers.current.push(window.setTimeout(() => setLit(i), step * i));
    const hold = step * 5 + 500 + Math.random() * 1200;
    timers.current.push(
      window.setTimeout(() => {
        setLit(0);
        setPhase("go");
        toast(c.toast);
      }, hold)
    );
  }

  const label = phase === "running" ? "Race start in progress" : phase === "go" ? "Replay the race start" : "Start the race";

  return (
    <li className="card od-card od-f1" data-reveal>
      <button type="button" className="od-art" onClick={start} aria-label={label} aria-disabled={phase === "running"}>
        <span className="f1-lights" aria-hidden="true">
          {[1, 2, 3, 4, 5].map((i) => (
            <span key={i} className={`f1-light${lit >= i ? " is-on" : ""}`} />
          ))}
        </span>
        <svg viewBox="0 0 320 150" aria-hidden="true">
          <path d="M40 100 L110 100 L130 78 L200 70 L250 74 L250 98 L290 98" fill="none" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />
          <path d="M90 100 L120 74 L170 66 L210 70 L232 92 L120 100 Z" className="fill-red" />
          <rect x="250" y="56" width="26" height="34" fill="none" stroke="currentColor" strokeWidth="4" />
          <path d="M150 66 Q160 50 178 54" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
          <circle cx="100" cy="108" r="20" fill="var(--s2)" stroke="currentColor" strokeWidth="5" />
          <circle cx="232" cy="108" r="20" fill="var(--s2)" stroke="currentColor" strokeWidth="5" />
        </svg>
        <span className="od-status">{phase === "go" ? "GO! · tap to replay" : phase === "running" ? "Hold…" : "Tap to start"}</span>
      </button>
      <CardText {...c} />
    </li>
  );
}

function MusicCard() {
  const c = offDuty.music;
  const [i, setI] = useState(0);
  return (
    <li className="card od-card od-music" data-reveal>
      <button
        type="button"
        className="od-art"
        onClick={() => setI((v) => (v + 1) % c.picks.length)}
        aria-label={`Next pick. Current: ${c.picks[i]}`}
      >
        <span className="eq" aria-hidden="true">
          {Array.from({ length: 14 }, (_, k) => (
            <span key={k} style={{ ["--k" as string]: k, height: `${20 + ((k * 37) % 80)}%` }} />
          ))}
        </span>
        <span key={i} className="od-prompt">
          {c.picks[i]}
        </span>
      </button>
      <CardText {...c} />
    </li>
  );
}

function GymCard() {
  const c = offDuty.gym;
  const [reps, setReps] = useState(0);
  const [lift, setLift] = useState(0);
  function rep() {
    setLift((v) => v + 1);
    setReps((v) => {
      const n = v + 1;
      if (n % 10 === 0) toast(c.toast);
      return n;
    });
  }
  return (
    <li className="card od-card od-gym" data-reveal>
      <button type="button" className="od-art" onClick={rep} aria-label={`Do a rep. Reps so far: ${reps}`}>
        <svg viewBox="0 0 320 170" aria-hidden="true">
          <line x1="40" y1="150" x2="280" y2="150" stroke="currentColor" strokeOpacity=".25" strokeWidth="3" />
          <g key={lift} className="barbell">
            <line x1="70" y1="80" x2="250" y2="80" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
            <rect x="74" y="52" width="16" height="56" rx="4" className="fill-red" />
            <rect x="94" y="62" width="12" height="36" rx="4" fill="currentColor" />
            <rect x="230" y="52" width="16" height="56" rx="4" className="fill-red" />
            <rect x="214" y="62" width="12" height="36" rx="4" fill="currentColor" />
          </g>
        </svg>
        <span className="od-status">{reps ? `${reps} rep${reps === 1 ? "" : "s"}` : "Tap to lift"}</span>
      </button>
      <CardText {...c} />
    </li>
  );
}

function ConcertCard() {
  const c = offDuty.concerts;
  const [i, setI] = useState(0);
  return (
    <li className="card od-card od-concert" data-reveal>
      <button
        type="button"
        className="od-art"
        onClick={() => setI((v) => (v + 1) % c.seen.length)}
        aria-label={`Next concert. Current: ${c.seen[i]}`}
      >
        <span key={i} className="ticket" aria-hidden="true">
          <span className="ticket-kicker">ADMIT ONE</span>
          <span className="ticket-name">{c.seen[i]}</span>
          <span className="ticket-no">ONE OF 30</span>
        </span>
      </button>
      <CardText {...c} />
    </li>
  );
}

function FestCard() {
  const c = offDuty.fest;
  const [open, setOpen] = useState(false);
  const dots = 60;
  return (
    <li className={`card od-card od-fest${open ? " is-open" : ""}`} data-reveal>
      <button type="button" className="od-art" onClick={() => setOpen((v) => !v)} aria-label={open ? "Close the gates" : "Open the gates"}>
        <span className="crowd" aria-hidden="true">
          {Array.from({ length: dots }, (_, k) => (
            <span key={k} style={{ ["--k" as string]: k }} />
          ))}
        </span>
        <span className="od-status">{open ? "5,000+ IN" : "GATES CLOSED"}</span>
      </button>
      <CardText {...c} />
    </li>
  );
}

export default function OffDuty() {
  return (
    <section id="off-duty" className="section off-duty" aria-labelledby="offduty-title">
      <div className="container">
        <SectionHeading id="offduty-title" tone="red" {...offDutyIntro} />
        <ul className="od-grid">
          <MusicCard />
          <ConcertCard />
          <GymCard />
          <FestCard />
          <BikeCard />
          <F1Card />
        </ul>
      </div>
    </section>
  );
}
