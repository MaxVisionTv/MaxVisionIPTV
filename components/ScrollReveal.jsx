"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect } from "react";

// Blocks that already animate on load keep their own animation.
const OWN = ".fade-up, .pop-in, .line, .poster-track, .marquee-track";

// Picks the blocks of every section (after the first, which is the page hero) that should slide in as you scroll:
// a section's children, the children of a ".wrap" inside it, and the items of any list.
function collect() {
  const sections = [...document.querySelectorAll("main section")].slice(1);
  const found = [];
  const push = (el, index, dir) => {
    if (!el || el.tagName === "svg" || el.closest("header, footer, details") || el.matches('[aria-hidden="true"]')) return;
    if (el.matches(OWN) || el.querySelector(OWN)) return;
    found.push({ el, index, dir });
  };
  const addChildren = (parent, dirs) => {
    [...parent.children].forEach((child, i) => {
      if (child.matches("ul, ol")) {
        [...child.children].forEach((li, j) => push(li, j, null));
      } else if (child.matches(".wrap")) {
        addChildren(child, null);
      } else {
        push(child, i, dirs ? dirs[i] : null);
      }
    });
  };
  sections.forEach((s) => {
    const two = s.children.length === 2 && s.classList.contains("grid");
    addChildren(s, two ? ["left", "right"] : null);
  });
  return found;
}

export default function ScrollReveal() {
  const pathname = usePathname();
  const useIso = typeof window === "undefined" ? useEffect : useLayoutEffect;

  useIso(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;

    const items = collect();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("in");
          io.unobserve(e.target);
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.1 },
    );
    items.forEach(({ el, index, dir }) => {
      el.classList.remove("rise");
      el.classList.add("rv", dir === "left" ? "rv-l" : dir === "right" ? "rv-r" : "rv-u");
      el.style.setProperty("--d", `${Math.min(index, 5) * 90}ms`);
      if (el.tagName === "LI" && /rounded-(2|3)xl/.test(`${el.className} ${el.firstElementChild?.className ?? ""}`)) el.dataset.tilt = "";
      io.observe(el);
    });
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
