export default function GamesLoading() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10">
      <div className="h-12 w-48 bg-white/5 rounded-lg animate-pulse mb-8" />
      <div className="space-y-3">{Array.from({ length: 6 }).map((_, i) => <div key={i} className="glass-card rounded-xl p-5 h-28 animate-pulse" />)}</div>
    </div>
  );
}
