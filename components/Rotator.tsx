"use client";

import { useEffect, useState } from "react";
import { prefersReducedMotion } from "@/lib/motion";

/** Cycles through phrases in place. Server render and reduced motion show the first one only. */
export default function Rotator({ prefix, phrases, interval = 2600 }: { prefix: string; phrases: string[]; interval?: number }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion() || phrases.length < 2) return;
    const id = window.setInterval(() => setI((v) => (v + 1) % phrases.length), interval);
    return () => clearInterval(id);
  }, [phrases.length, interval]);

  return (
    <>
      <span className="sr-only">
        {prefix} {phrases.join(" ")}
      </span>
      <span className="rotator" aria-hidden="true">
        {prefix}{" "}
        <span className="rotator-slot">
          <span key={i} className="rotator-word">
            {phrases[i]}
          </span>
        </span>
      </span>
    </>
  );
}
