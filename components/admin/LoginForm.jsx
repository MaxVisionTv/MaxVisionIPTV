"use client";

import { useActionState, useState } from "react";
import { login } from "@/app/admin/actions";
import AdminIcon from "./AdminIcon";
import { primary } from "./ui";

const box = "input !min-h-13 text-lg";

export default function LoginForm() {
  const [state, action, pending] = useActionState(login, null);
  const [visible, setVisible] = useState(false);
  return (
    <form action={action} className="mt-8 space-y-5 text-left">
      <label className="block font-semibold">Email
        <input name="email" type="email" required autoFocus autoComplete="username" defaultValue={state?.email} key={state?.email} maxLength={200} className={`${box} mt-1.5`} />
      </label>
      <label className="block font-semibold">Password
        <span className="relative mt-1.5 block">
          <input name="password" type={visible ? "text" : "password"} required autoComplete="current-password" maxLength={200} className={`${box} !pr-14`} />
          <button type="button" aria-label={visible ? "Hide password" : "Show password"} title={visible ? "Hide password" : "Show password"} onClick={() => setVisible(!visible)} className="absolute inset-y-1 right-1 grid w-11 place-items-center rounded-lg text-gold-deep transition hover:bg-[#f9ecd4]"><AdminIcon name={visible ? "eyeOff" : "eye"} className="size-6" /></button>
        </span>
      </label>
      {state?.message && <p role="alert" className="flex items-start gap-2 rounded-xl bg-[#fbe4e1] px-4 py-3 font-medium text-[#8f1d17]"><AdminIcon name="alert" className="mt-0.5 size-5 shrink-0" />{state.message}</p>}
      <button type="submit" disabled={pending} className={`${primary} !min-h-13 w-full text-lg`}>{pending ? <><AdminIcon name="spinner" className="spin size-5" /> Signing in</> : "Sign in"}</button>
    </form>
  );
}
