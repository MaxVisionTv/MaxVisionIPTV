"use client";

import { useState } from "react";
import { whatsappUrl } from "@/lib/links";
import Icon from "./Icon";
import { useSite } from "./SiteProvider";
import { WhatsAppIcon } from "./WhatsAppButton";

// Nothing is stored or sent to a server: both forms only write a WhatsApp message.
function useWhatsAppSubmit(compose) {
  const { business } = useSite();
  const [link, setLink] = useState(null);
  function onSubmit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (key) => String(data.get(key) || "").trim();
    const url = whatsappUrl(business, compose(get).filter(Boolean).join("\n"));
    setLink(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }
  return [link, onSubmit];
}

function Status({ link, note, dark, className = "justify-center text-center" }) {
  return (
    <p role="status" className={`flex items-start gap-2 text-[1.0625rem] ${className} ${dark ? "text-white/70" : "text-ink-soft"}`}>
      <WhatsAppIcon className={`mt-0.5 size-4 shrink-0 ${dark ? "text-gold" : "text-[#1f8f4e]"}`} />
      <span>
        {link ? (
          <>Your message is ready in WhatsApp. Didn&apos;t open? <a href={link} target="_blank" rel="noopener noreferrer" className="font-medium underline underline-offset-4">Open it here</a>.</>
        ) : (
          note
        )}
      </span>
    </p>
  );
}

const Required = () => <span aria-hidden="true" className="text-[#b3261e]"> *</span>;
const iconSpot = "pointer-events-none absolute left-4 text-ink-soft";

function Input({ label, icon, ...props }) {
  return (
    <label className="block font-semibold">
      {label}<Required />
      <span className="relative block">
        <span className={`${iconSpot} top-1/2 -translate-y-1/2`}><Icon name={icon} /></span>
        <input required className="field !pl-12 font-normal" {...props} />
      </span>
    </label>
  );
}

export default function ContactForm({ content }) {
  const [link, onSubmit] = useWhatsAppSubmit((get) => [
    "*New message from the website*",
    `*Name:* ${get("name")}`,
    `*Email:* ${get("email")}`,
    `*Message:* ${get("message")}`,
  ]);

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Input label={content.nameLabel} icon="user" name="name" maxLength={60} autoComplete="name" placeholder={content.namePlaceholder} />
        <Input label={content.emailLabel} icon="mail" name="email" type="email" maxLength={100} autoComplete="email" placeholder={content.emailPlaceholder} />
      </div>
      <label className="block font-semibold">
        {content.messageLabel}<Required />
        <span className="relative block">
          <span className={`${iconSpot} top-4`}><Icon name="chat" /></span>
          <textarea name="message" required rows={4} maxLength={600} placeholder={content.messagePlaceholder} className="field !pl-12 font-normal" />
        </span>
      </label>
      <div className="flex flex-col gap-4 sm:flex-row-reverse sm:items-center sm:justify-between">
        <button type="submit" className="btn btn-gold shrink-0 !rounded-xl font-semibold sm:!px-10"><Icon name="send" /> {content.button}</button>
        <Status link={link} note={content.note} className="justify-center text-center sm:justify-start sm:text-left" />
      </div>
    </form>
  );
}

export function OfferForm({ content, note }) {
  const [link, onSubmit] = useWhatsAppSubmit((get) => [
    content.message,
    `*Email:* ${get("email")}`,
  ]);

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <div className="flex flex-col gap-3 sm:flex-row">
        <span className="relative block grow">
          <span className={`${iconSpot} top-1/2 -translate-y-1/2`}><Icon name="mail" /></span>
          <input name="email" type="email" required maxLength={100} autoComplete="email" placeholder={content.placeholder} aria-label="Email address" className="field !mt-0 !pl-12 focus-visible:outline-gold" />
        </span>
        <button type="submit" className="btn btn-gold !rounded-xl font-semibold">{content.button}</button>
      </div>
      <Status link={link} note={note} dark className="justify-start pl-1 text-left" />
    </form>
  );
}
