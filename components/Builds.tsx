"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { BUILDS_REPO, PROJECTS_HUB, builds, buildsIntro, type Build } from "@/content/builds";
import SectionHeading from "./SectionHeading";

function BuildCard({ b }: { b: Build }) {
  const external = b.link && /^https?:/.test(b.link.href);
  return (
    // Cards added by "See all" mount after the reveal observer ran, so they start visible.
    <li className="card build" {...(b.featured ? { "data-reveal": "" } : { "data-reveal": "", "data-in": "" })}>
      <div className="build-shot">
        {b.image ? (
          <Image src={b.image.src} alt={b.image.alt} width={1280} height={800} sizes="(min-width: 960px) 360px, 92vw" />
        ) : (
          <span className="build-art" aria-hidden="true">
            {b.glyph}
          </span>
        )}
      </div>
      <div className="build-text">
        <p className="eyebrow">{b.tag}</p>
        <h3 className="build-name">{b.name}</h3>
        <p className="muted">{b.body}</p>
        <ul className="tool-list" aria-label="Tools">
          {b.tools.map((t) => (
            <li key={t} className="chip">
              {t}
            </li>
          ))}
        </ul>
        {b.link ? (
          external ? (
            <a className="text-link" href={b.link.href} target="_blank" rel="noopener noreferrer">
              {b.link.label}
            </a>
          ) : (
            <Link className="text-link" href={b.link.href}>
              {b.link.label}
            </Link>
          )
        ) : null}
      </div>
    </li>
  );
}

export default function Builds() {
  const [all, setAll] = useState(false);
  const featured = builds.filter((b) => b.featured);
  const shown = all ? builds : featured;
  const hidden = builds.length - featured.length;

  return (
    <section id="builds" className="section" aria-labelledby="builds-title">
      <div className="container">
        <SectionHeading id="builds-title" {...buildsIntro} />
        <ul className="builds-grid" id="builds-list">
          {shown.map((b) => (
            <BuildCard key={b.name} b={b} />
          ))}
        </ul>
        <div className="builds-actions">
          {hidden > 0 ? (
            <button type="button" className="btn btn-ghost" aria-expanded={all} aria-controls="builds-list" onClick={() => setAll((v) => !v)}>
              {all ? "Show fewer" : `See all ${builds.length} projects`}
            </button>
          ) : null}
          <a className="text-link" href={PROJECTS_HUB} target="_blank" rel="noopener noreferrer">
            All projects, live ↗
          </a>
          {BUILDS_REPO ? (
            <a className="text-link" href={BUILDS_REPO} target="_blank" rel="noopener noreferrer">
              Code on GitHub ↗
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
}
