export default function Loading() {
  return (
    <div role="status" aria-label="Loading" className="animate-pulse space-y-5">
      <div className="h-72 rounded-3xl bg-[#f3e6cd]" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {[0, 1, 2].map((i) => <div key={i} className="h-56 rounded-3xl bg-white" />)}
      </div>
    </div>
  );
}
