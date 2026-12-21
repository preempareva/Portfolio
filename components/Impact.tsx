import Link from "next/link";
import { chapters, impactIntro } from "@/content/impact";
import { isVisible } from "@/lib/flags";
import Counter from "./Counter";
import SectionHeading from "./SectionHeading";

export default function Impact() {
  return (
    <section id="impact" className="section" aria-labelledby="impact-title">
      <div className="container">
        <SectionHeading id="impact-title" {...impactIntro} />
        {chapters.map((ch) => {
          const stats = ch.stats.filter(isVisible);
          if (!stats.length) return null;
          return (
            <div key={ch.eyebrow} className="chapter">
              <div className="chapter-head" data-reveal>
                <p className="eyebrow">{ch.eyebrow}</p>
                <h3 className="chapter-title">{ch.heading}</h3>
                <p className="muted">{ch.intro}</p>
              </div>
              {/* Focusable so keyboard users can scroll the swipeable row on phones. */}
              <ul className={`stat-grid${stats.length % 2 === 0 ? " is-pair" : ""}`} tabIndex={0} aria-label={ch.heading}>
                {stats.map((s) => (
                  <li key={s.label} className="card stat" data-reveal>
                    <p className="stat-value">
                      <Counter value={s.value} />
                    </p>
                    <p className="stat-label">{s.label}</p>
                    <p className="muted">{s.body}</p>
                    {s.detail ? <p className="stat-detail">{s.detail}</p> : null}
                    {s.href ? (
                      <Link className="text-link stat-link" href={s.href}>
                        The story →<span className="sr-only">: {s.label}</span>
                      </Link>
                    ) : null}
                  </li>
                ))}
              </ul>
              {stats.length > 1 ? (
                <p className="eyebrow swipe-hint" aria-hidden="true">
                  SWIPE FOR MORE →
                </p>
              ) : null}
            </div>
          );
        })}
      </div>
    </section>
  );
}
