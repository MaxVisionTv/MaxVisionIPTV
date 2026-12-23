"use client";

import { whatsappUrl } from "@/lib/links";
import { useSite } from "./SiteProvider";

export function WhatsAppIcon({ className = "size-5 shrink-0" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      <path d="M3.5 20.5l1.3-4.4A8.6 8.6 0 1 1 8 19.3z" />
      <path d="M9 8.6c0 3.4 3 6.4 6.4 6.4l.6-1.8-2-1-.9.9a5 5 0 0 1-2.2-2.2l.9-.9-1-2z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function WhatsAppButton({ message, children, className = "btn-main" }) {
  const { business } = useSite();
  return (
    <a href={whatsappUrl(business, message)} target="_blank" rel="noopener noreferrer" className={`btn ${className}`}>
      <WhatsAppIcon className="size-7 shrink-0" />
      {children}
    </a>
  );
}
