type Props = {
  /** Steps in order. Prefix a step with "!" to mark it as the result. */
  steps: string[];
  caption?: string;
};

/** Simple left-to-right (top-to-bottom on phones) process diagram for case studies. */
export default function Flow({ steps, caption }: Props) {
  return (
    <figure className="flow">
      <ol className="flow-steps">
        {steps.map((raw, i) => {
          const result = raw.startsWith("!");
          return (
            <li key={i} className={`flow-step${result ? " is-result" : ""}`}>
              <span className="flow-n" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              {result ? raw.slice(1) : raw}
            </li>
          );
        })}
      </ol>
      {caption ? <figcaption className="eyebrow">{caption}</figcaption> : null}
    </figure>
  );
}
