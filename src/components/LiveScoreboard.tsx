"use client";
import { useLiveScore } from "./LiveScoreContext";
import { GameWithRatings } from "@/lib/utils";

export default function LiveScoreboard({ game }: { game: GameWithRatings }) {
  const live = useLiveScore(game.externalId);

  const homeScore = live?.homeScore ?? game.homeScore;
  const awayScore = live?.awayScore ?? game.awayScore;
  const clock     = live?.clock ?? null;
  const status    = live ? live.status : game.status;

  const showScores = status === "final" || status === "live";
  const isWinner = (a: number | null, b: number | null) =>
    a !== null && b !== null && a > b;

  return (
    <div className="flex items-center justify-center gap-6 sm:gap-12 mb-8">
      {/* Away team */}
      <div className="text-center flex-1">
        <div
          className={`text-5xl sm:text-7xl font-black tracking-tight leading-none mb-1 ${
            showScores
              ? isWinner(awayScore, homeScore) ? "text-white" : "text-slate-500"
              : "text-white"
          }`}
          style={{ fontFamily: "var(--font-display)" }}
        >
          {game.awayTeamAbbr}
        </div>
        <div className="text-sm text-slate-500">{game.awayTeam}</div>
        {showScores && (
          <div
            className={`text-4xl sm:text-5xl font-black font-mono mt-2 transition-all ${
              isWinner(awayScore, homeScore) ? "text-white" : "text-slate-600"
            }`}
          >
            {awayScore ?? "–"}
          </div>
        )}
      </div>

      {/* Center — FINAL / LIVE clock / VS */}
      <div className="text-center flex-shrink-0 min-w-[64px]">
        {status === "final" && (
          <div className="text-xs font-mono text-slate-600 tracking-widest">FINAL</div>
        )}
        {status === "live" && (
          <div className="flex flex-col items-center gap-1.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-turf-400 animate-pulse" />
              <span className="text-xs font-bold text-turf-400 tracking-wider">LIVE</span>
            </div>
            {clock && (
              <div className="text-[11px] font-mono text-slate-400 text-center leading-tight">
                {clock}
              </div>
            )}
          </div>
        )}
        {status === "upcoming" && (
          <div className="text-slate-600 text-2xl">VS</div>
        )}
      </div>

      {/* Home team */}
      <div className="text-center flex-1">
        <div
          className={`text-5xl sm:text-7xl font-black tracking-tight leading-none mb-1 ${
            showScores
              ? isWinner(homeScore, awayScore) ? "text-white" : "text-slate-500"
              : "text-white"
          }`}
          style={{ fontFamily: "var(--font-display)" }}
        >
          {game.homeTeamAbbr}
        </div>
        <div className="text-sm text-slate-500">{game.homeTeam}</div>
        {showScores && (
          <div
            className={`text-4xl sm:text-5xl font-black font-mono mt-2 transition-all ${
              isWinner(homeScore, awayScore) ? "text-white" : "text-slate-600"
            }`}
          >
            {homeScore ?? "–"}
          </div>
        )}
      </div>
    </div>
  );
}
