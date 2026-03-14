import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { computeAggregates, formatDate, LEAGUE_CONFIG, GameWithRatings } from "@/lib/utils"; // LEAGUE_CONFIG used for border color below
import LeagueBadge from "@/components/LeagueBadge";
import StatusBadge from "@/components/StatusBadge";
import FanScoreRing from "@/components/FanScoreRing";
import RatingBar from "@/components/RatingBar";
import RatingForm from "@/components/RatingForm";
import RatingComment from "@/components/RatingComment";
import ActualStartTimeEditor from "@/components/ActualStartTimeEditor";
import LiveScoreboard from "@/components/LiveScoreboard";
async function getGame(id: string): Promise<GameWithRatings | null> {
  const game = await prisma.game.findUnique({ where: { id }, include: { ratings: { orderBy: { createdAt: "desc" } }, _count: { select: { ratings: true } } } });
  if (!game) return null;
  return { ...game, scheduledTime: game.scheduledTime.toISOString(), actualStartTime: game.actualStartTime?.toISOString() ?? null, createdAt: game.createdAt.toISOString(), updatedAt: game.updatedAt.toISOString(), ratings: game.ratings.map(r => ({ ...r, createdAt: r.createdAt.toISOString() })) };
}
export default async function GameDetailPage({ params }: { params: { id: string } }) {
  const game = await getGame(params.id);
  if (!game) notFound();
  const agg = computeAggregates(game.ratings);
  const lc = LEAGUE_CONFIG[game.league];
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10">
      <Link href="/games" className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-white transition-colors mb-8">← Back to Games</Link>
      <div className="glass-card rounded-2xl overflow-hidden mb-8 animate-slide-up" style={{ borderTop: `3px solid ${lc?.color || "#94a3b8"}` }}>
        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-3 mb-6"><LeagueBadge league={game.league} /><StatusBadge status={game.status} />{game.venue && <span className="text-xs text-slate-600 font-mono">📍 {game.venue}</span>}</div>
          <LiveScoreboard game={game} />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-white/5 pt-6">
            <div><div className="text-xs text-slate-600 font-mono mb-1">SCHEDULED</div><div className="text-sm text-slate-300">{formatDate(game.scheduledTime)}</div></div>
            <div><div className="text-xs text-slate-600 font-mono mb-1">ACTUAL START</div><ActualStartTimeEditor gameId={game.id} actualStartTime={game.actualStartTime} status={game.status} /></div>
            <div><div className="text-xs text-slate-600 font-mono mb-1">SPREAD</div><div className="text-sm text-slate-300 font-mono">{game.spread || "N/A"}</div></div>
            <div><div className="text-xs text-slate-600 font-mono mb-1">OVER/UNDER</div><div className="text-sm text-slate-300 font-mono">{game.overUnder ? `O/U ${game.overUnder}` : "N/A"}</div></div>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-3 space-y-6 animate-slide-up stagger-2">
          <div className="glass-card rounded-xl p-6">
            <h2 className="text-xl font-black text-white mb-5" style={{fontFamily:"var(--font-display)"}}>FAN RATINGS</h2>
            {agg ? (
              <div className="flex items-center gap-6 mb-6">
                <FanScoreRing score={agg.fanScore} size="lg" count={agg.count} />
                <div className="flex-1 space-y-3">
                  <RatingBar label="Excitement" value={agg.excitement} icon="⚡" />
                  <RatingBar label="Competitiveness" value={agg.competitiveness} icon="⚔️" />
                  <RatingBar label="Quality of Play" value={agg.qualityOfPlay} icon="🎯" />
                  <RatingBar label="Enjoyment" value={agg.overallEnjoyment} icon="🎉" />
                  <RatingBar label="Drama" value={agg.storylineDrama} icon="🎭" />
                </div>
              </div>
            ) : <div className="text-center py-8"><p className="text-4xl mb-3">📊</p><p className="text-slate-400 font-medium">No ratings yet — be the first!</p></div>}
          </div>
          {game.ratings.length > 0 && (
            <div>
              <h3 className="text-lg font-black text-white mb-4" style={{fontFamily:"var(--font-display)"}}>ALL REVIEWS ({game.ratings.length})</h3>
              <div className="space-y-3">{game.ratings.map(rating => <RatingComment key={rating.id} rating={rating} />)}</div>
            </div>
          )}
        </div>
        <div className="lg:col-span-2 animate-slide-up stagger-3"><div className="sticky top-24"><RatingForm gameId={game.id} status={game.status} /></div></div>
      </div>
    </div>
  );
}
