import "./admin.css";

export const metadata = { title: { absolute: "Admin | Max Vision" }, robots: { index: false, follow: false } };

export default function AdminLayout({ children }) {
  return <div className="admin min-h-svh bg-paper text-ink">{children}</div>;
}
