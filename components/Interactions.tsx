"use client";

import { useEffect } from "react";
import { prefersReducedMotion } from "@/lib/motion";

const MAGNET_RANGE = 70; // px beyond the button edge where the pull starts
const MAGNET_PULL = 0.28;

/**
 * Pointer-only polish, desktop (fine pointer) only:
 * - cards get a soft glow that follows the cursor (--mx/--my on the hovered .card)
 * - [data-magnetic] buttons lean toward the cursor
 */
export default function Interactions() {
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const reduce = prefersReducedMotion();
    let frame = 0;
    let last: PointerEvent | null = null;
    let activeCard: HTMLElement | null = null;
    const pulled = new Set<HTMLElement>();

    const update = () => {
      frame = 0;
      const e = last;
      if (!e) return;
      const card = (e.target as Element | null)?.closest<HTMLElement>(".card") ?? null;
      if (card !== activeCard) {
        activeCard?.removeAttribute("data-glow");
        activeCard = card;
        card?.setAttribute("data-glow", "");
      }
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
      }
      if (reduce) return;
      document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
        const r = el.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        const inRange = Math.abs(dx) < r.width / 2 + MAGNET_RANGE && Math.abs(dy) < r.height / 2 + MAGNET_RANGE;
        if (inRange) {
          el.style.transform = `translate(${dx * MAGNET_PULL}px, ${dy * MAGNET_PULL}px)`;
          pulled.add(el);
        } else if (pulled.has(el)) {
          el.style.transform = "";
          pulled.delete(el);
        }
      });
    };

    const onMove = (e: PointerEvent) => {
      last = e;
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onLeave = () => {
      activeCard?.removeAttribute("data-glow");
      activeCard = null;
      pulled.forEach((el) => (el.style.transform = ""));
      pulled.clear();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      if (frame) cancelAnimationFrame(frame);
      onLeave();
    };
  }, []);

  return null;
}
