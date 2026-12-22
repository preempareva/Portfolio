import { site } from "@/content/site";

/** "Pick your slice": one short route per kind of visitor, right under the hero. */
export default function Paths() {
  return (
    <section className="paths" aria-label="Where to start">
      <div className="container">
        {/* Focusable so keyboard users can scroll the swipeable row on phones. */}
        <ul className="paths-grid" tabIndex={0} aria-label="Where to start">
          {site.paths.map((p) => (
            <li key={p.who} className="card path">
              <p className="eyebrow">{p.who}</p>
              <p className="path-title">{p.title}</p>
              <p className="muted">{p.body}</p>
              <div className="path-links">
                {p.links.map((l) => (
                  <a
                    key={l.href}
                    className="text-link"
                    href={l.href}
                    {...(l.href.endsWith(".pdf") ? { target: "_blank", rel: "noopener" } : {})}
                  >
                    {l.label}
                  </a>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
