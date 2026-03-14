import { prisma } from "@/lib/prisma";
import { computeAggregates, GameWithRatings } from "@/lib/utils";
import GameCard from "@/components/GameCard";
import Link from "next/link";
async function getGames(): Promise<GameWithRatings[]> {
  const games = await prisma.game.findMany({ include: { ratings: true, _count: { select: { ratings: true } } }, orderBy: { scheduledTime: "desc" } });
  return games.map(g => ({ ...g, scheduledTime: g.scheduledTime.toISOString(), actualStartTime: g.actualStartTime?.toISOString() ?? null, createdAt: g.createdAt.toISOString(), updatedAt: g.updatedAt.toISOString(), ratings: g.ratings.map(r => ({ ...r, createdAt: r.createdAt.toISOString() })) }));
}
export default async function HomePage() {
  const allGames = await getGames();
  const topRated = allGames.filter(g => g.ratings.length > 0).map(g => ({ game: g, agg: computeAggregates(g.ratings)! })).sort((a, b) => b.agg.fanScore - a.agg.fanScore).slice(0, 5);
  const upcoming = allGames.filter(g => g.status === "upcoming").slice(0, 4);
  const recent = allGames.filter(g => g.status === "final").slice(0, 4);
  const totalRatings = allGames.reduce((acc, g) => acc + g.ratings.length, 0);
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10">
      <section className="text-center mb-16 animate-slide-up">
        <div className="inline-flex items-center gap-2 bg-gold-500/10 border border-gold-500/20 rounded-full px-4 py-1.5 mb-6">
          <span className="h-1.5 w-1.5 rounded-full bg-gold-400 animate-pulse" />
          <span className="text-xs font-semibold text-gold-400 tracking-wider">FAN-POWERED RATINGS</span>
        </div>
        <h1 className="text-6xl sm:text-8xl font-black text-white mb-4 leading-none" style={{fontFamily:"var(--font-display)"}}>RATE EVERY<br /><span className="text-gold-400">GAME</span></h1>
        <p className="text-lg text-slate-400 max-w-xl mx-auto mb-8">The definitive fan ratings platform for NFL, NBA, MLB, NCAAB, and NCAAF.</p>
        <div className="flex items-center justify-center gap-8 mb-8">
          <div className="text-center"><div className="text-3xl font-black text-white" style={{fontFamily:"var(--font-display)"}}>{allGames.length}</div><div className="text-xs text-slate-600 font-mono">GAMES</div></div>
          <div className="h-8 w-px bg-white/10" />
          <div className="text-center"><div className="text-3xl font-black text-white" style={{fontFamily:"var(--font-display)"}}>{totalRatings}</div><div className="text-xs text-slate-600 font-mono">RATINGS</div></div>
          <div className="h-8 w-px bg-white/10" />
          <div className="text-center"><div className="text-3xl font-black text-white" style={{fontFamily:"var(--font-display)"}}>5</div><div className="text-xs text-slate-600 font-mono">LEAGUES</div></div>
        </div>
        <Link href="/games" className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-400 text-pitch-950 font-bold px-6 py-3 rounded-lg transition-all hover:scale-105 text-sm">Browse All Games →</Link>
      </section>
      {topRated.length > 0 && (
        <section className="mb-14 animate-slide-up stagger-2">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3"><div className="h-6 w-1 bg-gold-500 rounded-full" /><h2 className="text-3xl font-black text-white" style={{fontFamily:"var(--font-display)"}}>TOP RATED GAMES</h2></div>
            <Link href="/games?sort=rated" className="text-xs text-slate-500 hover:text-gold-400 transition-colors font-mono">View all →</Link>
          </div>
          <div className="space-y-3">{topRated.map(({ game }, idx) => <GameCard key={game.id} game={game} rank={idx + 1} />)}</div>
        </section>
      )}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 animate-slide-up stagger-3">
        {upcoming.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-5"><div className="flex items-center gap-3"><div className="h-5 w-1 bg-ice-400 rounded-full" /><h2 className="text-xl font-bold text-white">Upcoming Games</h2></div></div>
            <div className="space-y-3">{upcoming.map(g => <GameCard key={g.id} game={g} />)}</div>
          </section>
        )}
        {recent.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-5"><div className="flex items-center gap-3"><div className="h-5 w-1 bg-ember-400 rounded-full" /><h2 className="text-xl font-bold text-white">Recent Results</h2></div></div>
            <div className="space-y-3">{recent.map(g => <GameCard key={g.id} game={g} />)}</div>
          </section>
        )}
      </div>
    </div>
  );
}
