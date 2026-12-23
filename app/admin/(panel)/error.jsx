"use client";

import { primary } from "@/components/admin/ui";

export default function PanelError() {
  return (
    <div className="py-16 text-center">
      <h1 className="text-3xl font-bold">This page could not load</h1>
      <p className="mt-2 text-lg text-ink-soft">The database may be busy. Nothing you saved is lost.</p>
      <button type="button" onClick={() => location.reload()} className={`${primary} mt-6`}>Try again</button>
    </div>
  );
}
