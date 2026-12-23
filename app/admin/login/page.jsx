import { redirect } from "next/navigation";
import LoginForm from "@/components/admin/LoginForm";
import { getAdmin } from "@/lib/server/auth";

export default async function LoginPage() {
  if (await getAdmin()) redirect("/admin");
  return (
    <main className="admin-glow grid min-h-svh place-items-center px-4 py-10">
      <div className="enter w-full max-w-md rounded-3xl bg-white px-6 py-9 text-center shadow-[0_50px_90px_-45px_rgb(90_60_20/0.6)] ring-1 ring-inset ring-line sm:px-9">
        <img src="/logo-light.png" alt="Max Vision" className="mx-auto h-auto w-full max-w-72" />
        <h1 className="mt-6 text-3xl font-bold">Welcome back</h1>
        <p className="mt-1.5 text-lg text-ink-soft">Sign in to change your website.</p>
        <LoginForm />
      </div>
    </main>
  );
}
