import Image from "next/image";
import { BUILDS_REPO, builds, buildsIntro, moreBuilds } from "@/content/builds";
import SectionHeading from "./SectionHeading";

export default function Builds() {
  return (
    <section id="builds" className="section" aria-labelledby="builds-title">
      <div className="container">
        <SectionHeading id="builds-title" {...buildsIntro} />
        <ul className="builds-grid">
          {builds.map((b) => (
            <li key={b.name} className="card build" data-reveal>
              {b.image ? (
                <div className="build-shot">
                  <Image src={b.image.src} alt={b.image.alt} width={1280} height={800} sizes="(min-width: 960px) 360px, 92vw" />
                </div>
              ) : null}
              <div className="build-text">
                <p className="eyebrow">{b.tag}</p>
                <h3 className="build-name">{b.name}</h3>
                <p className="muted">{b.body}</p>
                {b.href ? (
                  <a className="text-link" href={b.href} target="_blank" rel="noopener noreferrer">
                    Open ↗
                  </a>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
        <div className="builds-more" data-reveal>
          <p className="label">ALSO IN THE BOX</p>
          <ul className="builds-more-list">
            {moreBuilds.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
          {BUILDS_REPO ? (
            <a className="text-link" href={BUILDS_REPO} target="_blank" rel="noopener noreferrer">
              All of them on GitHub ↗
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
}
