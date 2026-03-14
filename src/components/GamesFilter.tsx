"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";
const LEAGUES = ["all","NFL","NBA","MLB","NCAAB","NCAAF"];
const STATUSES = ["all","upcoming","live","final"];
const SORTS = [{value:"recent",label:"Most Recent"},{value:"rated",label:"Highest Rated"},{value:"reviewed",label:"Most Reviewed"}];
export default function GamesFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const league = searchParams.get("league") || "all";
  const status = searchParams.get("status") || "all";
  const sort = searchParams.get("sort") || "recent";
  const updateParam = useCallback((key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set(key, value);
    router.push(`/games?${params.toString()}`);
  }, [router, searchParams]);
  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex items-center gap-1 bg-white/5 rounded-lg p-1">{LEAGUES.map(l => <button key={l} onClick={() => updateParam("league", l)} className={`px-3 py-1.5 rounded-md text-xs font-bold font-mono tracking-wider transition-all ${league === l ? "bg-gold-500 text-pitch-950" : "text-slate-400 hover:text-white hover:bg-white/5"}`}>{l === "all" ? "ALL" : l}</button>)}</div>
      <div className="flex items-center gap-1 bg-white/5 rounded-lg p-1">{STATUSES.map(s => <button key={s} onClick={() => updateParam("status", s)} className={`px-3 py-1.5 rounded-md text-xs font-semibold capitalize transition-all ${status === s ? "bg-pitch-600 text-white" : "text-slate-400 hover:text-white hover:bg-white/5"}`}>{s === "all" ? "All Status" : s}</button>)}</div>
      <select value={sort} onChange={e => updateParam("sort", e.target.value)} className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-slate-300 focus:outline-none cursor-pointer">{SORTS.map(s => <option key={s.value} value={s.value} className="bg-pitch-900">{s.label}</option>)}</select>
    </div>
  );
}
