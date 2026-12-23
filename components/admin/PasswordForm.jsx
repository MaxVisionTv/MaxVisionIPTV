"use client";

import { useActionState } from "react";
import { changePassword } from "@/app/admin/actions";
import { card, primary } from "./ui";

export default function PasswordForm() {
  const [state, action, pending] = useActionState(changePassword, null);
  return (
    <form action={action} className={`${card} mt-6 max-w-lg space-y-5 p-5 sm:p-7`}>
      <h2 className="text-2xl font-bold">Change password</h2>
      <label className="block font-semibold">Current password<input name="current" type="password" required autoComplete="current-password" maxLength={200} className="input mt-1.5" /></label>
      <label className="block font-semibold">New password<span className="block text-[0.9375rem] font-normal text-ink-soft">At least 10 characters.</span><input name="next" type="password" required minLength={10} maxLength={72} autoComplete="new-password" className="input mt-1.5" /></label>
      <label className="block font-semibold">New password again<input name="again" type="password" required minLength={10} maxLength={72} autoComplete="new-password" className="input mt-1.5" /></label>
      {state?.message && <p role="alert" className={`rounded-xl px-4 py-3 font-medium ${state.ok ? "bg-[#e3f1e4] text-[#1f5a31]" : "bg-[#fbe4e1] text-[#8f1d17]"}`}>{state.message}</p>}
      <button type="submit" disabled={pending} className={primary}>{pending ? "Changing" : "Change password"}</button>
    </form>
  );
}
