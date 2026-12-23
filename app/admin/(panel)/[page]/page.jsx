import { notFound } from "next/navigation";
import PageEditor from "@/components/admin/PageEditor";
import { getPage } from "@/lib/content/schema";
import { requireAdmin } from "@/lib/server/auth";
import { loadContent } from "@/lib/server/editor";

export default async function EditPage({ params }) {
  const admin = await requireAdmin();
  const page = getPage((await params).page);
  if (!page) notFound();
  const { content } = await loadContent(admin.db);
  return <PageEditor key={page.key} page={page} content={content[page.key]} />;
}
