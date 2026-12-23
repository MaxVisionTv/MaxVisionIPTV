"use client";

import { useEffect, useRef } from "react";
import AdminIcon from "./AdminIcon";

// Mounted means open. The browser keeps focus inside and closes it on Escape.
export default function Dialog({ title, about, onClose, side = false, width = "42rem", footer, children }) {
  const ref = useRef(null);
  const close = useRef(onClose);
  close.current = onClose;

  useEffect(() => {
    const el = ref.current;
    el.showModal();
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = previous;
      el.close();
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={title}
      onCancel={(e) => {
        if (e.target !== ref.current) return;
        e.preventDefault();
        close.current();
      }}
      onMouseDown={(e) => e.target === ref.current && close.current()}
      className={`${side ? "side" : "rounded-3xl"} bg-transparent p-0`}
      style={{ width: `min(${width}, ${side ? "100vw" : "calc(100vw - 1.5rem)"})` }}
    >
      <div className={`flex flex-col overflow-hidden bg-paper shadow-[0_40px_90px_-30px_rgb(20_13_8/0.8)] ${side ? "h-dvh" : "max-h-[calc(100dvh-1.5rem)] rounded-3xl"}`}>
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-line bg-white px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <h2 className="text-xl font-bold">{title}</h2>
            {about && <p className="mt-0.5 text-ink-soft">{about}</p>}
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="-mr-1 grid size-10 shrink-0 place-items-center rounded-xl text-ink-soft transition hover:bg-[#f9ecd4] hover:text-ink">
            <AdminIcon name="close" />
          </button>
        </div>
        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">{children}</div>
        {footer && <div className="flex shrink-0 flex-wrap items-center justify-end gap-2.5 border-t border-line bg-white px-5 py-4 sm:px-6">{footer}</div>}
      </div>
    </dialog>
  );
}
