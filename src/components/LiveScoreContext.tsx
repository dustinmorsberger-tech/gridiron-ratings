"use client";
import { createContext, useContext } from "react";
import type { LiveGameData } from "@/app/api/live/route";

export type LiveScoreMap = Record<string, LiveGameData>;

export const LiveScoreContext = createContext<LiveScoreMap>({});

export function useLiveScore(externalId: string | null | undefined): LiveGameData | null {
  const map = useContext(LiveScoreContext);
  if (!externalId) return null;
  return map[externalId] ?? null;
}
