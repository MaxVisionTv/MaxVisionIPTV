"use client";

import { useEffect, useState } from "react";
import Icon from "./Icon";

// Switches between the cream (light) and dark theme. The choice is kept in this browser only.
// The first paint is handled by the small script in app/layout.jsx, so there is no flash.
export default function ThemeToggle({ className = "" }) {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.dataset.theme === "dark");
  }, []);

  function toggle() {
    const next = !dark;
    setDark(next);
    if (next) document.documentElement.dataset.theme = "dark";
    else delete document.documentElement.dataset.theme;
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      // Private mode: the theme still switches, it just isn't remembered.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={dark}
      aria-label="Dark theme"
      title={dark ? "Switch to light theme" : "Switch to dark theme"}
      className={`grid size-12 shrink-0 cursor-pointer place-items-center rounded-xl bg-[#fbf1dd] text-ink ring-1 ring-inset ring-[#e2cba0] transition hover:ring-[#b27a1f] active:scale-90 ${className}`}
    >
      <Icon name={dark ? "sun" : "moon"} className="size-6" />
    </button>
  );
}
