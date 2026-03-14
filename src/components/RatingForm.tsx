"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
const DIMENSIONS = [
  { key: "excitement", label: "Excitement", icon: "⚡", desc: "How thrilling or intense the game felt" },
  { key: "competitiveness", label: "Competitiveness", icon: "⚔️", desc: "How close or contested the game was" },
  { key: "qualityOfPlay", label: "Quality of Play", icon: "🎯", desc: "Skill level, execution, and performance quality" },
  { key: "overallEnjoyment", label: "Overall Enjoyment", icon: "🎉", desc: "Personal enjoyment as a fan watching" },
  { key: "storylineDrama", label: "Storyline & Drama", icon: "🎭", desc: "Narrative stakes, rivalries, or memorable moments" },
] as const;
type DimensionKey = (typeof DIMENSIONS)[number]["key"];
function getSliderColor(v: number) { if(v>=8) return "#4ade80"; if(v>=6) return "#fbbf24"; if(v>=4) return "#fb923c"; return "#94a3b8"; }
function getRatingLabel(v: number) { if(v===10) return "Perfect"; if(v>=9) return "Exceptional"; if(v>=8) return "Excellent"; if(v>=7) return "Good"; if(v>=6) return "Above Average"; if(v>=5) return "Average"; if(v>=4) return "Below Average"; if(v>=3) return "Poor"; if(v>=2) return "Bad"; return "Terrible"; }
export default function RatingForm({ gameId, status }: { gameId: string; status: string }) {
  const router = useRouter();
  const [ratings, setRatings] = useState<Record<DimensionKey, number>>({ excitement:5, competitiveness:5, qualityOfPlay:5, overallEnjoyment:5, storylineDrama:5 });
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const fanScore = Object.values(ratings).reduce((a,b) => a+b, 0) / DIMENSIONS.length;
  const handleSubmit = async () => {
    setSubmitting(true); setError("");
    try {
      const res = await fetch("/api/ratings", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ gameId, ...ratings, comment: comment.trim() || null }) });
      if (!res.ok) { const data = await res.json(); throw new Error(data.error || "Failed to submit"); }
      setSubmitted(true);
      setTimeout(() => router.refresh(), 500);
    } catch(e: unknown) { setError(e instanceof Error ? e.message : "Something went wrong"); }
    finally { setSubmitting(false); }
  };
  if (status === "upcoming") return <div className="glass-card rounded-xl p-6 text-center"><p className="text-4xl mb-3">⏳</p><p className="text-slate-400 font-medium">Game hasn't started yet</p><p className="text-slate-600 text-sm mt-1">Come back after the game to leave your rating</p></div>;
  if (submitted) return <div className="glass-card rounded-xl p-8 text-center"><p className="text-5xl mb-4">🎉</p><h3 className="text-xl font-bold text-white mb-2">Rating Submitted!</h3><p className="text-slate-400 mb-4">Your Fan Score: <span className="text-gold-400 font-bold text-lg">{fanScore.toFixed(1)}</span></p></div>;
  return (
    <div className="glass-card rounded-xl overflow-hidden">
      <div className="bg-pitch-800/50 px-6 py-4 border-b border-white/5 flex items-center justify-between">
        <div><h3 className="font-bold text-white">Rate This Game</h3><p className="text-xs text-slate-500 mt-0.5">Slide to rate each dimension</p></div>
        <div className="text-center"><div className="text-3xl font-black leading-none" style={{fontFamily:"var(--font-display)",color:getSliderColor(fanScore)}}>{fanScore.toFixed(1)}</div><div className="text-[10px] text-slate-600 font-mono mt-0.5">FAN SCORE</div></div>
      </div>
      <div className="p-6 space-y-6">
        {DIMENSIONS.map(dim => {
          const val = ratings[dim.key]; const color = getSliderColor(val);
          return (
            <div key={dim.key}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2"><span className="text-lg">{dim.icon}</span><div><div className="text-sm font-semibold text-slate-200">{dim.label}</div><div className="text-xs text-slate-600">{dim.desc}</div></div></div>
                <div className="text-right"><span className="text-xl font-black font-mono" style={{color}}>{val}</span><div className="text-[10px] text-slate-600">{getRatingLabel(val)}</div></div>
              </div>
              <input type="range" min={1} max={10} step={1} value={val} onChange={e => setRatings(prev => ({ ...prev, [dim.key]: Number(e.target.value) }))} style={{background:`linear-gradient(to right, ${color} ${((val-1)/9)*100}%, rgba(255,255,255,0.05) ${((val-1)/9)*100}%)`}} />
              <div className="flex justify-between text-[9px] text-slate-700 font-mono mt-1 px-0.5">{[1,2,3,4,5,6,7,8,9,10].map(n => <span key={n}>{n}</span>)}</div>
            </div>
          );
        })}
        <div>
          <label className="text-sm font-semibold text-slate-300 mb-2 block">💬 Comment <span className="text-slate-600 font-normal">(optional)</span></label>
          <textarea value={comment} onChange={e => setComment(e.target.value)} placeholder="What made this game memorable?" maxLength={500} rows={3} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-gold-500/50 transition-all resize-none" />
          <div className="text-right text-xs text-slate-700 mt-1 font-mono">{comment.length}/500</div>
        </div>
        {error && <p className="text-sm text-red-400 bg-red-500/10 rounded-lg px-4 py-2">{error}</p>}
        <button onClick={handleSubmit} disabled={submitting} className="w-full py-3 rounded-lg font-bold text-sm tracking-wide transition-all disabled:opacity-50" style={{background:submitting?"rgba(245,158,11,0.3)":"linear-gradient(135deg, #f59e0b, #d97706)",color:"#050810"}}>
          {submitting ? "Submitting..." : `Submit Rating · ${fanScore.toFixed(1)} Fan Score`}
        </button>
      </div>
    </div>
  );
}
