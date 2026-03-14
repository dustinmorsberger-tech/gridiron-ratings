"use client";
export default function RatingBar({ label, value, icon }: { label: string; value: number; icon?: string }) {
  const pct = (value / 10) * 100;
  const barColor = value >= 8.5 ? "bg-turf-500" : value >= 7 ? "bg-gold-500" : value >= 5 ? "bg-ember-500" : "bg-slate-500";
  return (
    <div className="flex items-center gap-3">
      <div className="w-36 flex-shrink-0 flex items-center gap-1.5">{icon && <span className="text-sm">{icon}</span>}<span className="text-xs text-slate-400 font-medium">{label}</span></div>
      <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden"><div className={`h-full rounded-full ${barColor} rating-bar-fill`} style={{ width: `${pct}%` }} /></div>
      <span className="w-8 text-right text-xs font-mono font-semibold text-slate-300">{value.toFixed(1)}</span>
    </div>
  );
}
