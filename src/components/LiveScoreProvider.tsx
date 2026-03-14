"use client";
import { useState, useEffect, useCallback } from "react";
import { LiveScoreContext, LiveScoreMap } from "./LiveScoreContext";
import type { LiveGameData } from "@/app/api/live/route";

const POLL_INTERVAL_MS = 30_000;

export default function LiveScoreProvider({ children }: { children: React.ReactNode }) {
  const [scores, setScores] = useState<LiveScoreMap>({});

  const poll = useCallback(async () => {
    try {
      const res = await fetch("/api/live", { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json() as { games: LiveGameData[] };
      const map: LiveScoreMap = {};
      for (const g of data.games) map[g.externalId] = g;
      setScores(map);
    } catch {
      // silently ignore network errors
    }
  }, []);

  useEffect(() => {
    poll();
    const id = setInterval(poll, POLL_INTERVAL_MS);
    return () => clearInterval(id);
  }, [poll]);

  return (
    <LiveScoreContext.Provider value={scores}>
      {children}
    </LiveScoreContext.Provider>
  );
}
