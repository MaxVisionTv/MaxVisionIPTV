import PasswordForm from "@/components/admin/PasswordForm";
import { requireAdmin } from "@/lib/server/auth";

export default async function AccountPage() {
  const admin = await requireAdmin();
  return (
    <>
      <h1 className="text-3xl font-bold">Your account</h1>
      <p className="mt-1 text-lg text-ink-soft">Signed in as {admin.email}</p>
      <PasswordForm />
    </>
  );
}
