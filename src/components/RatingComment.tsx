import { RatingType } from "@/lib/utils";
function MiniBar({ value }: { value: number }) {
  const color = value>=8?"bg-turf-500":value>=6?"bg-gold-500":"bg-ember-500";
  return <div className="w-12 h-1.5 bg-white/5 rounded-full overflow-hidden"><div className={`h-full rounded-full ${color}`} style={{width:`${(value/10)*100}%`}} /></div>;
}
export default function RatingComment({ rating }: { rating: RatingType }) {
  const fanScore = (rating.excitement+rating.competitiveness+rating.qualityOfPlay+rating.overallEnjoyment+rating.storylineDrama)/5;
  const dims = [{label:"EXC",value:rating.excitement},{label:"COMP",value:rating.competitiveness},{label:"QUAL",value:rating.qualityOfPlay},{label:"ENJ",value:rating.overallEnjoyment},{label:"DRM",value:rating.storylineDrama}];
  return (
    <div className="glass-card rounded-lg p-4 space-y-3">
      <div className="flex items-start justify-between gap-3">
        <span className="text-xs text-slate-500 font-mono">{new Date(rating.createdAt).toLocaleDateString("en-US",{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"})}</span>
        <span className="text-lg font-black font-mono" style={{fontFamily:"var(--font-display)",color:fanScore>=8.5?"#4ade80":fanScore>=7?"#fbbf24":fanScore>=5?"#fb923c":"#94a3b8"}}>{fanScore.toFixed(1)}</span>
      </div>
      <div className="flex items-center gap-3 flex-wrap">{dims.map(d => <div key={d.label} className="flex items-center gap-1.5"><span className="text-[9px] text-slate-600 font-mono w-7">{d.label}</span><MiniBar value={d.value} /><span className="text-[10px] text-slate-500 font-mono">{d.value}</span></div>)}</div>
      {rating.comment && <p className="text-sm text-slate-300 leading-relaxed border-t border-white/5 pt-3">"{rating.comment}"</p>}
    </div>
  );
}
