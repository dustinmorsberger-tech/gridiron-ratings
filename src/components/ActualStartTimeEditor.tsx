"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
export default function ActualStartTimeEditor({ gameId, actualStartTime, status }: { gameId: string; actualStartTime: string | null; status: string }) {
  const router = useRouter();
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [value, setValue] = useState(actualStartTime ? new Date(actualStartTime).toISOString().slice(0,16) : "");
  if (status === "upcoming") return null;
  const handleSave = async () => {
    setSaving(true);
    try {
      await fetch(`/api/games/${gameId}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ actualStartTime: value ? new Date(value).toISOString() : null }) });
      setEditing(false); router.refresh();
    } finally { setSaving(false); }
  };
  if (editing) return <div className="flex items-center gap-2"><input type="datetime-local" value={value} onChange={e => setValue(e.target.value)} className="bg-white/5 border border-gold-500/40 rounded px-3 py-1.5 text-sm text-slate-200 focus:outline-none font-mono" /><button onClick={handleSave} disabled={saving} className="px-3 py-1.5 bg-gold-500 text-pitch-950 rounded text-xs font-bold hover:bg-gold-400 disabled:opacity-50 transition-colors">{saving?"...":"Save"}</button><button onClick={() => setEditing(false)} className="px-3 py-1.5 bg-white/5 text-slate-400 rounded text-xs hover:bg-white/10 transition-colors">Cancel</button></div>;
  return <div className="flex items-center gap-2"><span className="text-sm text-slate-400 font-mono">{actualStartTime ? new Date(actualStartTime).toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit"}) : "Not logged"}</span><button onClick={() => setEditing(true)} className="text-xs text-slate-600 hover:text-gold-400 transition-colors underline underline-offset-2">edit</button></div>;
}
