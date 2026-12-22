import Link from "next/link";
import { work, workIntro } from "@/content/work";
import { isVisible } from "@/lib/flags";
import SectionHeading from "./SectionHeading";
import WorkAccordion from "./WorkAccordion";

export default function Work() {
  const items = work.filter(isVisible);
  const featured = items.filter((w) => w.featured);
  const rest = items.filter((w) => !w.featured);
  // Group the compact list by where the work happened, keeping the newest-first order.
  // A personal write-up sits with the group before it instead of getting its own label.
  const groups = rest.reduce<{ where: string; items: typeof rest }[]>((acc, w) => {
    const ctx = w.context.split(" · ")[0];
    const where = ctx.toLowerCase().startsWith("personal") && acc.length ? acc[acc.length - 1].where : ctx;
    const g = acc.find((x) => x.where === where);
    if (g) g.items.push(w);
    else acc.push({ where, items: [w] });
    return acc;
  }, []);

  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <div className="container">
        <SectionHeading id="work-title" {...workIntro} />
        <WorkAccordion items={featured} />
        {groups.length ? (
          <div className="work-more" data-reveal>
            {groups.map((g) => (
              <div key={g.where} className="work-more-group">
                <p className="label">{g.where.toUpperCase()}</p>
                <ul className="work-more-list">
                  {g.items.map((w) => (
                    <li key={w.slug}>
                      <Link className="card work-more-link" href={`/work/${w.slug}`}>
                        <span className="work-kicker">
                          <span className="work-n">{w.n}</span> {w.kicker}
                        </span>
                        <span className="work-more-title">{w.title}</span>
                        <span className="work-more-hl">
                          {w.highlights[0].value} <span className="muted">{w.highlights[0].label}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
