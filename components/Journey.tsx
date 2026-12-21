"use client";

import { useEffect, useRef } from "react";
import { journey, journeyIntro } from "@/content/journey";
import SectionHeading from "./SectionHeading";

// Marker centre sits 38px below the top of each node (see .timeline-marker).
const MARKER_CENTRE = 38;

export default function Journey() {
  const listRef = useRef<HTMLDivElement>(null);

  // Scroll-driven rail: fill grows and the traveller dot rides its end; nodes light up as it passes.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const nodes = Array.from(list.querySelectorAll<HTMLElement>(".timeline-node"));
    let railH = 0;
    let frame = 0;

    const measure = () => {
      const last = nodes[nodes.length - 1];
      railH = last ? last.offsetTop : 0;
      list.style.setProperty("--rail-h", `${railH}px`);
    };
    const update = () => {
      frame = 0;
      const top = list.getBoundingClientRect().top + MARKER_CENTRE;
      const travelled = window.innerHeight * 0.55 - top;
      const p = railH > 0 ? Math.min(1, Math.max(0, travelled / railH)) : 0;
      list.style.setProperty("--fill", p.toFixed(4));
      for (const n of nodes) {
        if (travelled >= n.offsetTop - 2) n.setAttribute("data-passed", "");
        else n.removeAttribute("data-passed");
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const ro = new ResizeObserver(() => {
      measure();
      update();
    });
    ro.observe(list);
    measure();
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section id="journey" className="section" aria-labelledby="journey-title">
      <div className="container journey-layout">
        <div className="journey-head">
          <SectionHeading id="journey-title" {...journeyIntro} />
        </div>
        <div className="timeline" ref={listRef}>
          <span className="timeline-rail" aria-hidden="true" />
          <span className="timeline-fill" aria-hidden="true" />
          <span className="timeline-traveller" aria-hidden="true" />
          <ol className="timeline-list">
          {journey.map((node) => (
            <li key={node.heading} className={`timeline-node${node.current ? " is-current" : ""}`} data-reveal>
              <span className="timeline-marker" aria-hidden="true" />
              <article className="card timeline-card" aria-current={node.current ? "step" : undefined}>
                <div className="timeline-meta">
                  <p className="eyebrow">
                    {node.meta.map((m) => (
                      <span key={m} className="block">
                        {m}
                      </span>
                    ))}
                  </p>
                  {node.current ? <span className="now-chip">NOW</span> : null}
                </div>
                <h3 className="card-title">{node.heading}</h3>
                <dl className="timeline-facts">
                  <dt className="label-accent">WORKED ON</dt>
                  <dd>{node.workedOn}</dd>
                  <dt className="label-accent">LEARNED</dt>
                  <dd>{node.learned}</dd>
                  <dt className="label-accent">CONTRIBUTED</dt>
                  <dd>{node.contributed}</dd>
                </dl>
                {node.quote ? (
                  <figure className="timeline-quote">
                    <blockquote>“{node.quote.text}”</blockquote>
                    <figcaption className="eyebrow">{node.quote.by}</figcaption>
                  </figure>
                ) : null}
                {node.links?.length ? (
                  <ul className="timeline-links">
                    {node.links.map((l) => (
                      <li key={l.label}>
                        {l.href ? (
                          <a className="text-link" href={l.href} target="_blank" rel="noopener noreferrer">
                            {l.label} ↗
                          </a>
                        ) : (
                          <span className="chip">{l.label}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </article>
            </li>
          ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
