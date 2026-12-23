import AdminUI from "@/components/admin/AdminUI";
import Shell from "@/components/admin/Shell";
import { pages } from "@/lib/content/schema";
import { requireAdmin } from "@/lib/server/auth";

export default async function PanelLayout({ children }) {
  const admin = await requireAdmin();
  return (
    <AdminUI>
      <Shell email={admin.email} logo="/logo-light.png" pages={pages.map(({ key, label, icon }) => ({ key, label, icon }))}>{children}</Shell>
    </AdminUI>
  );
}
