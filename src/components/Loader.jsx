export default function Loader() {
  return (
    <div className="space-y-6" role="status" aria-label="Loading weather">
      <div className="mx-auto h-56 max-w-md animate-pulse rounded-3xl bg-white/10 md:mx-0" />
      <div className="h-40 animate-pulse rounded-3xl bg-white/10" />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-28 animate-pulse rounded-3xl bg-white/10" />
        ))}
      </div>
    </div>
  );
}
