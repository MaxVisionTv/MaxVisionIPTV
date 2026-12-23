import Link from "next/link";
import { primary } from "@/components/admin/ui";

export default function PanelNotFound() {
  return (
    <div className="py-16 text-center">
      <h1 className="text-3xl font-bold">This page is not in the admin</h1>
      <p className="mt-2 text-lg text-ink-soft">The link may be old. Everything you can change is on the dashboard.</p>
      <Link href="/admin" className={`${primary} mt-6`}>Go to the dashboard</Link>
    </div>
  );
}
