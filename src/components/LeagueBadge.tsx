import { LEAGUE_CONFIG } from "@/lib/utils";
export default function LeagueBadge({ league }: { league: string }) {
  const config = LEAGUE_CONFIG[league] || { bgColor: "rgba(100,100,100,0.2)", textColor: "#94a3b8" };
  return <span className="inline-flex items-center gap-1 rounded px-2 py-0.5 text-xs font-bold tracking-wider font-mono" style={{ background: config.bgColor, color: config.textColor }}>{league}</span>;
}
