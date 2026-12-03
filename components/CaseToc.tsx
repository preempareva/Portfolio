"use client";

import { useEffect, useState } from "react";

type Entry = { id: string; text: string };

const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** "On this page" list built from the case study's section headings; highlights the one in view. */
export default function CaseToc() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [active, setActive] = useState("");

  useEffect(() => {
    const heads = Array.from(document.querySelectorAll<HTMLHeadingElement>(".prose h2"));
    heads.forEach((h) => {
      if (!h.id) h.id = slug(h.textContent ?? "");
    });
    setEntries(heads.map((h) => ({ id: h.id, text: h.textContent ?? "" })));
    const seen = new Map<string, boolean>();
    const io = new IntersectionObserver(
      (list) => {
        for (const e of list) seen.set(e.target.id, e.isIntersecting);
        const first = heads.find((h) => seen.get(h.id));
        if (first) setActive(first.id);
      },
      { rootMargin: "-15% 0px -70% 0px" }
    );
    heads.forEach((h) => io.observe(h));
    return () => io.disconnect();
  }, []);

  if (!entries.length) return <aside className="case-toc" aria-hidden="true" />;

  return (
    <aside className="case-toc">
      <nav aria-label="On this page">
        <p className="eyebrow">ON THIS PAGE</p>
        <ol>
          {entries.map((e, i) => (
            <li key={e.id}>
              <a href={`#${e.id}`} aria-current={active === e.id ? "true" : undefined}>
                <span className="case-toc-n">{String(i + 1).padStart(2, "0")}</span>
                {e.text}
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </aside>
  );
}
