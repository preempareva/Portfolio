"use client";

import { useState } from "react";
import { playIntro, steps } from "@/content/domain";
import IncidentRoom from "./IncidentRoom";
import SectionHeading from "./SectionHeading";

/** How I work (step strip) + the Incident Room, as one section. */
export default function Play() {
  const [stepId, setStepId] = useState(steps[0].id);
  const step = steps.find((s) => s.id === stepId)!;

  return (
    <section id="play" className="section" aria-labelledby="play-title">
      <div className="container">
        <SectionHeading id="play-title" {...playIntro} />

        <div data-reveal>
          <ol className="steps" aria-label="How I work a problem through">
            {steps.map((s, i) => (
              <li key={s.id}>
                <button type="button" className="step" aria-pressed={s.id === stepId} onClick={() => setStepId(s.id)}>
                  <span className="sr-only">Step {i + 1}: </span>
                  {s.label}
                </button>
                {i < steps.length - 1 ? (
                  <span className="step-arrow" aria-hidden="true">
                    →
                  </span>
                ) : null}
              </li>
            ))}
          </ol>
          <div className="step-explain" aria-live="polite">
            <p>{step.explain}</p>
          </div>
        </div>

        <IncidentRoom />
      </div>
    </section>
  );
}
