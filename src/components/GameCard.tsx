"use client";
import Link from "next/link";
import { GameWithRatings, computeAggregates, formatShortDate, LEAGUE_CONFIG } from "@/lib/utils";
import LeagueBadge from "./LeagueBadge";
import StatusBadge from "./StatusBadge";
import FanScoreRing from "./FanScoreRing";
import { useLiveScore } from "./LiveScoreContext";

export default function GameCard({ game, rank }: { game: GameWithRatings; rank?: number }) {
  const live = useLiveScore(game.externalId);

  const homeScore  = live?.homeScore ?? game.homeScore;
  const awayScore  = live?.awayScore ?? game.awayScore;
  const clock      = live?.clock ?? null;
  const status     = live ? live.status : game.status;
  const showScores = status === "final" || status === "live";

  const agg          = computeAggregates(game.ratings);
  const leagueConfig = LEAGUE_CONFIG[game.league];

  return (
    <Link href={`/games/${game.id}`}>
      <article className="glass-card rounded-xl p-5 transition-all duration-200 hover:scale-[1.01] hover:shadow-xl hover:shadow-black/40 group cursor-pointer relative overflow-hidden">
        <div
          className="absolute top-0 left-0 right-0 h-0.5 rounded-t-xl opacity-60 group-hover:opacity-100 transition-opacity"
          style={{ background: leagueConfig?.color || "#94a3b8" }}
        />
        {rank && (
          <div className="absolute top-3 right-4 font-display text-4xl text-white/5 select-none" style={{ fontFamily: "var(--font-display)" }}>
            #{rank}
          </div>
        )}

        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            {/* Header row */}
            <div className="flex items-center gap-2 mb-3">
              <LeagueBadge league={game.league} />
              <StatusBadge status={status} />
              {/* Live clock inline */}
              {status === "live" && clock && (
                <span className="text-[10px] font-mono text-turf-400 bg-turf-400/10 rounded px-1.5 py-0.5">
                  {clock}
                </span>
              )}
              <span className="text-xs text-slate-600 font-mono ml-auto">
                {formatShortDate(game.scheduledTime)}
              </span>
            </div>

            {/* Score row */}
            <div className="flex items-center gap-3 mb-3">
              <div className="text-center">
                <div className="text-2xl font-black tracking-tight leading-none" style={{ fontFamily: "var(--font-display)" }}>
                  {game.awayTeamAbbr}
                </div>
                <div className="text-[10px] text-slate-500 mt-0.5">
                  {game.awayTeam.split(" ").slice(-1)[0]}
                </div>
              </div>

              <div className="flex flex-col items-center gap-1">
                {showScores && awayScore !== null && homeScore !== null ? (
                  <div className="flex items-center gap-2">
                    <span className={`text-xl font-black font-mono transition-all ${awayScore > homeScore ? "text-white" : "text-slate-500"}`}>
                      {awayScore}
                    </span>
                    <span className="text-slate-600 text-sm">—</span>
                    <span className={`text-xl font-black font-mono transition-all ${homeScore > awayScore ? "text-white" : "text-slate-500"}`}>
                      {homeScore}
                    </span>
                  </div>
                ) : (
                  <span className="text-xs text-slate-600 font-mono px-2">VS</span>
                )}
              </div>

              <div className="text-center">
                <div className="text-2xl font-black tracking-tight leading-none" style={{ fontFamily: "var(--font-display)" }}>
                  {game.homeTeamAbbr}
                </div>
                <div className="text-[10px] text-slate-500 mt-0.5">
                  {game.homeTeam.split(" ").slice(-1)[0]}
                </div>
              </div>
            </div>

            {/* Meta row */}
            <div className="flex items-center gap-3 flex-wrap">
              {game.spread && (
                <span className="text-xs font-mono text-slate-500 bg-white/5 rounded px-2 py-0.5">{game.spread}</span>
              )}
              {game.overUnder && (
                <span className="text-xs font-mono text-slate-500 bg-white/5 rounded px-2 py-0.5">O/U {game.overUnder}</span>
              )}
              {game.venue && (
                <span className="text-xs text-slate-600 truncate">{game.venue}</span>
              )}
            </div>
          </div>

          {/* Fan score ring */}
          <div className="flex-shrink-0">
            {agg ? (
              <FanScoreRing score={agg.fanScore} size="md" count={agg.count} />
            ) : (
              <div className="w-[72px] h-[72px] rounded-full border border-white/5 flex items-center justify-center">
                <span className="text-[10px] text-slate-600 text-center font-mono leading-tight">NO<br />RATINGS</span>
              </div>
            )}
          </div>
        </div>
      </article>
    </Link>
  );
}
