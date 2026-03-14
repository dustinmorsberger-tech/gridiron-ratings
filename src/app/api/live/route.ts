import { NextResponse } from "next/server";

const LEAGUES = [
  { name: "NFL",   url: "https://site.api.espn.com/apis/site/v2/sports/football/nfl/scoreboard" },
  { name: "NBA",   url: "https://site.api.espn.com/apis/site/v2/sports/basketball/nba/scoreboard" },
  { name: "MLB",   url: "https://site.api.espn.com/apis/site/v2/sports/baseball/mlb/scoreboard" },
  { name: "NCAAB", url: "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard" },
  { name: "NCAAF", url: "https://site.api.espn.com/apis/site/v2/sports/football/college-football/scoreboard" },
] as const;

export interface LiveGameData {
  externalId: string;
  homeScore: number;
  awayScore: number;
  clock: string | null;
  status: "live";
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
async function fetchLiveForLeague(name: string, url: string): Promise<LiveGameData[]> {
  try {
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) return [];
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const data = await res.json() as { events?: any[] };
    const results: LiveGameData[] = [];

    for (const event of data.events ?? []) {
      if (event.status?.type?.state !== "in") continue;

      const competition = event.competitions?.[0];
      if (!competition) continue;

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const home = competition.competitors?.find((c: any) => c.homeAway === "home");
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const away = competition.competitors?.find((c: any) => c.homeAway === "away");
      if (!home || !away) continue;

      results.push({
        externalId: `${name}-${event.id}`,
        homeScore: parseInt(home.score ?? "0", 10),
        awayScore: parseInt(away.score ?? "0", 10),
        // ESPN provides e.g. "4:32 - 4th Quarter" or "Bottom 7th"
        clock: event.status?.type?.shortDetail ?? event.status?.type?.detail ?? null,
        status: "live",
      });
    }

    return results;
  } catch {
    return [];
  }
}

export async function GET() {
  const all = await Promise.all(
    LEAGUES.map(({ name, url }) => fetchLiveForLeague(name, url))
  );
  const games = all.flat();
  return NextResponse.json({ games });
}
