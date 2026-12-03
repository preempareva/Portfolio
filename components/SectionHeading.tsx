type Props = {
  eyebrow: string;
  before: string;
  accent: string;
  intro?: string;
  tone?: "lime" | "red";
  as?: "h1" | "h2";
  center?: boolean;
  id?: string;
};

// Each word sits in a clipping box so it can rise into view when the header is revealed.
function Word({ text, i }: { text: string; i: number }) {
  return (
    <span className="h-word">
      <span style={{ ["--w" as string]: i }}>{text}</span>
    </span>
  );
}

export default function SectionHeading({ eyebrow, before, accent, intro, tone = "lime", as = "h2", center, id }: Props) {
  const H = as;
  const words = before.split(" ");
  return (
    <header className={`section-head${center ? " is-center" : ""}`} data-reveal>
      <p className="eyebrow">{eyebrow}</p>
      <H className="h-section" id={id}>
        {words.map((w, i) => (
          <span key={i}>
            <Word text={w} i={i} />{" "}
          </span>
        ))}
        <em className={`serif-accent${tone === "red" ? " is-red" : ""}`}>
          <Word text={accent} i={words.length} />
        </em>
      </H>
      {intro ? <p className="section-intro">{intro}</p> : null}
    </header>
  );
}
