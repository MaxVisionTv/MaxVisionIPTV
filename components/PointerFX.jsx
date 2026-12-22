"use client";

import { useEffect } from "react";

// Mouse-only effects: cards tilt towards the pointer and a soft gold light follows it across the page hero.
export default function PointerFX() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !matchMedia("(pointer: fine)").matches) return;

    let tilted = null;
    const reset = (el) => {
      el.style.transition = "transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)";
      el.style.transform = "";
    };

    const onMove = (e) => {
      const card = e.target.closest?.("[data-tilt]");
      if (tilted && tilted !== card) reset(tilted);
      if (card) {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transition = "transform 0.12s linear";
        card.style.transform = `perspective(900px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg)`;
        tilted = card;
      } else {
        tilted = null;
      }

      const hero = document.querySelector("main section");
      if (hero) {
        const r = hero.getBoundingClientRect();
        hero.dataset.spot = "";
        hero.style.setProperty("--mx", `${e.clientX - r.left}px`);
        hero.style.setProperty("--my", `${e.clientY - r.top}px`);
        hero.style.setProperty("--hx", Math.max(-0.5, Math.min(0.5, (e.clientX - r.left) / r.width - 0.5)).toFixed(3));
        hero.style.setProperty("--hy", Math.max(-0.5, Math.min(0.5, (e.clientY - r.top) / r.height - 0.5)).toFixed(3));
      }
    };
    const onLeave = () => {
      if (tilted) reset(tilted);
      tilted = null;
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return null;
}
