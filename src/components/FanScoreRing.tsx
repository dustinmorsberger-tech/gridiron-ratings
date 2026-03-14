"use client";
import { getScoreColor, formatScore } from "@/lib/utils";
interface FanScoreRingProps { score: number; size?: "sm" | "md" | "lg"; count?: number; }
export default function FanScoreRing({ score, size = "md", count }: FanScoreRingProps) {
  const sizeMap = { sm: { outer: 52, text: "text-sm", label: "text-[9px]" }, md: { outer: 72, text: "text-lg", label: "text-[10px]" }, lg: { outer: 96, text: "text-2xl", label: "text-xs" } };
  const s = sizeMap[size];
  const circumference = 2 * Math.PI * ((s.outer - 8) / 2);
  const dashOffset = circumference * (1 - (score / 10));
  const colorClass = getScoreColor(score);
  const strokeColors: Record<string, string> = { "text-turf-400": "#4ade80", "text-gold-400": "#fbbf24", "text-ember-400": "#fb923c", "text-slate-400": "#94a3b8" };
  const strokeColor = strokeColors[colorClass] || "#fbbf24";
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative" style={{ width: s.outer, height: s.outer }}>
        <svg width={s.outer} height={s.outer} className="-rotate-90">
          <circle cx={s.outer/2} cy={s.outer/2} r={(s.outer-8)/2} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="4" />
          <circle cx={s.outer/2} cy={s.outer/2} r={(s.outer-8)/2} fill="none" stroke={strokeColor} strokeWidth="4" strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={dashOffset} style={{ transition: "stroke-dashoffset 0.8s cubic-bezier(0.34,1.56,0.64,1)" }} />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`font-black leading-none ${s.text} ${colorClass}`} style={{fontFamily:"var(--font-display)"}}>{formatScore(score)}</span>
        </div>
      </div>
      {count !== undefined && <span className={`${s.label} text-slate-500 font-mono`}>{count} {count === 1 ? "rating" : "ratings"}</span>}
    </div>
  );
}
