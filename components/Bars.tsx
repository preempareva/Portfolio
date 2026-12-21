type Bar = {
  label: string;
  /** Bar length as a share of the largest value in the chart. */
  value: number;
  /** Text shown at the end of the bar; defaults to the value. */
  display?: string;
  /** "muted" for the before / noise bars, "accent" for the result. */
  tone?: "muted" | "accent";
};

type Props = { title?: string; bars: Bar[]; caption?: string };

/** Small horizontal bar chart for case studies: before vs after, or what explains what. */
export default function Bars({ title, bars, caption }: Props) {
  const max = Math.max(...bars.map((b) => b.value), 0.0001);
  return (
    <figure className="bars">
      {title ? <p className="label">{title}</p> : null}
      <ul className="bars-list">
        {bars.map((b) => (
          <li key={b.label} className={`bars-row${b.tone === "accent" ? " is-accent" : ""}`}>
            <span className="bars-label">{b.label}</span>
            <span className="bars-track" aria-hidden="true">
              <span className="bars-fill" style={{ width: `${Math.max(1.5, (b.value / max) * 100)}%` }} />
            </span>
            <span className="bars-value">{b.display ?? String(b.value)}</span>
          </li>
        ))}
      </ul>
      {caption ? <figcaption className="eyebrow">{caption}</figcaption> : null}
    </figure>
  );
}
