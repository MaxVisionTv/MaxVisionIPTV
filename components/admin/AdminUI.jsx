"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import AdminIcon from "./AdminIcon";
import Dialog from "./Dialog";
import { danger, primary, quiet } from "./ui";

const UIContext = createContext(null);
export const useUI = () => useContext(UIContext);

// Short messages, "are you sure" questions, and the memory of unsaved work.
export default function AdminUI({ children }) {
  const [toast, setToast] = useState(null);
  const [question, setQuestion] = useState(null);
  const unsaved = useRef(false);

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), toast.bad ? 7000 : 3500);
    return () => clearTimeout(id);
  }, [toast]);

  const notify = useCallback((message, bad = false) => setToast({ message, bad, id: Date.now() }), []);
  const ask = useCallback((q) => new Promise((resolve) => setQuestion({ ...q, resolve })), []);
  const answer = (yes) => {
    question.resolve(yes);
    setQuestion(null);
  };
  const value = useMemo(() => ({ notify, ask, unsaved }), [notify, ask]);

  return (
    <UIContext.Provider value={value}>
      {children}
      <div role="status" className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-4">
        {toast && (
          <p key={toast.id} className={`enter pointer-events-auto flex max-w-lg items-start gap-3 rounded-2xl px-5 py-3.5 font-medium text-white shadow-[0_24px_50px_-20px_rgb(20_13_8/0.8)] ${toast.bad ? "bg-[#8f1d17]" : "bg-ink"}`}>
            <AdminIcon name={toast.bad ? "alert" : "check"} className={`mt-0.5 size-5 shrink-0 ${toast.bad ? "" : "text-gold-lit"}`} />
            {toast.message}
          </p>
        )}
      </div>
      {question && (
        <Dialog
          title={question.title}
          width="28rem"
          onClose={() => answer(false)}
          footer={
            <>
              <button type="button" onClick={() => answer(false)} className={quiet}>{question.no || "Cancel"}</button>
              <button type="button" onClick={() => answer(true)} className={question.risky ? danger : primary}>{question.yes}</button>
            </>
          }
        >
          <p className="px-5 py-5 sm:px-6">{question.text}</p>
        </Dialog>
      )}
    </UIContext.Provider>
  );
}

export const leaveQuestion = { title: "Leave without saving?", text: "You have changes on this page that are not saved yet. They will be lost.", yes: "Leave without saving", no: "Stay here", risky: true };

// A link that asks first when there is unsaved work on the page.
export function GuardLink({ href, onNavigate, ...props }) {
  const { unsaved, ask } = useUI();
  const router = useRouter();
  return (
    <Link
      href={href}
      onNavigate={async (e) => {
        if (!unsaved.current) return onNavigate?.();
        e.preventDefault();
        if (!(await ask(leaveQuestion))) return;
        unsaved.current = false;
        onNavigate?.();
        router.push(href);
      }}
      {...props}
    />
  );
}
