import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="wrap py-24 lg:py-32">
      <h1 className="h-page">No signal on this page.</h1>
      <p className="mt-5 max-w-xl text-lg text-ink-soft">The link may be old or mistyped. The home page is working fine.</p>
      <Link href="/" className="btn btn-main mt-8">Go to the home page</Link>
    </div>
  );
}
