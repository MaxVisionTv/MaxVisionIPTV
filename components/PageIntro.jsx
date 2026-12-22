export default function PageIntro({ title, children }) {
  return (
    <div className="wrap pb-10 pt-10 lg:pb-14 lg:pt-16">
      <h1 className="h-page max-w-5xl"><span className="line"><span>{title}</span></span></h1>
      <p className="mt-4 max-w-xl text-lg text-ink-soft">{children}</p>
    </div>
  );
}
