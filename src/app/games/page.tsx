import { Suspense } from "react";
import { prisma } from "@/lib/prisma";
import { GameWithRatings, computeAggregates } from "@/lib/utils";
import GameCard from "@/components/GameCard";
import GamesFilter from "@/components/GamesFilter";
async function getGames(league: string, status: string, sort: string): Promise<GameWithRatings[]> {
  const where: Record<string, string> = {};
  if (league && league !== "all") where.league = league;
  if (status && status !== "all") where.status = status;
  const games = await prisma.game.findMany({ where, include: { ratings: true, _count: { select: { ratings: true } } }, orderBy: { scheduledTime: "desc" } });
  const mapped: GameWithRatings[] = games.map(g => ({ ...g, scheduledTime: g.scheduledTime.toISOString(), actualStartTime: g.actualStartTime?.toISOString() ?? null, createdAt: g.createdAt.toISOString(), updatedAt: g.updatedAt.toISOString(), ratings: g.ratings.map(r => ({ ...r, createdAt: r.createdAt.toISOString() })) }));
  if (sort === "rated") return mapped.sort((a, b) => { const aa = computeAggregates(a.ratings), ab = computeAggregates(b.ratings); if (!aa && !ab) return 0; if (!aa) return 1; if (!ab) return -1; return ab.fanScore - aa.fanScore; });
  if (sort === "reviewed") return mapped.sort((a, b) => b.ratings.length - a.ratings.length);
  return mapped;
}
export default async function GamesPage({ searchParams }: { searchParams: { league?: string; status?: string; sort?: string } }) {
  const league = searchParams.league || "all", status = searchParams.status || "all", sort = searchParams.sort || "recent";
  const games = await getGames(league, status, sort);
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10">
      <div className="mb-8"><h1 className="text-5xl font-black text-white mb-2" style={{fontFamily:"var(--font-display)"}}>ALL GAMES</h1><p className="text-slate-500 text-sm">{games.length} game{games.length !== 1 ? "s" : ""} found</p></div>
      <div className="mb-8"><Suspense fallback={<div className="h-10 bg-white/5 rounded-lg animate-pulse" />}><GamesFilter /></Suspense></div>
      {games.length === 0 ? (
        <div className="text-center py-24"><p className="text-5xl mb-4">🏟️</p><p className="text-xl font-bold text-slate-400">No games found</p></div>
      ) : (
        <div className="space-y-3">{games.map((game, idx) => <div key={game.id} className="animate-slide-up opacity-0" style={{ animationDelay: `${idx * 0.04}s`, animationFillMode: "forwards" }}><GameCard game={game} /></div>)}</div>
      )}
    </div>
  );
}
