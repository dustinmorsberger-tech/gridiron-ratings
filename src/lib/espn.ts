import { prisma } from "./prisma";

const LEAGUES = [
  { name: "NFL",   url: "https://site.api.espn.com/apis/site/v2/sports/football/nfl/scoreboard" },
  { name: "NBA",   url: "https://site.api.espn.com/apis/site/v2/sports/basketball/nba/scoreboard" },
  { name: "MLB",   url: "https://site.api.espn.com/apis/site/v2/sports/baseball/mlb/scoreboard" },
  { name: "NCAAB", url: "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard" },
  { name: "NCAAF", url: "https://site.api.espn.com/apis/site/v2/sports/football/college-football/scoreboard" },
] as const;

function mapStatus(espnStatus: string): string {
  if (espnStatus === "pre")  return "upcoming";
  if (espnStatus === "in")   return "live";
  if (espnStatus === "post") return "final";
  return "upcoming";
}

interface EspnCompetitor {
  homeAway: "home" | "away";
  team: { displayName: string; abbreviation: string };
  score?: string;
  linescores?: unknown[];
}

interface EspnEvent {
  id: string;
  date: string;
  status: { type: { state: string } };
  competitions: Array<{
    competitors: EspnCompetitor[];
    venue?: { fullName?: string };
    odds?: Array<{ details?: string; overUnder?: number }>;
  }>;
}

interface EspnResponse {
  events?: EspnEvent[];
}

function parseSpreadFromDetails(details: string | undefined): string | null {
  if (!details) return null;
  // ESPN odds details look like "KC -3.5" or "PK"
  return details.trim() || null;
}

async function fetchLeague(league: string, url: string): Promise<number> {
  let data: EspnResponse;
  try {
    const res = await fetch(url, { next: { revalidate: 0 } });
    if (!res.ok) {
      console.error(`ESPN fetch failed for ${league}: ${res.status}`);
      return 0;
    }
    data = await res.json() as EspnResponse;
  } catch (err) {
    console.error(`ESPN fetch error for ${league}:`, err);
    return 0;
  }

  const events = data.events ?? [];
  let count = 0;

  for (const event of events) {
    try {
      const competition = event.competitions?.[0];
      if (!competition) continue;

      const competitors = competition.competitors ?? [];
      const home = competitors.find((c) => c.homeAway === "home");
      const away = competitors.find((c) => c.homeAway === "away");
      if (!home || !away) continue;

      const status = mapStatus(event.status?.type?.state ?? "pre");
      const isFinished = status === "final";
      const isLive     = status === "live";

      const homeScore = (isFinished || isLive) && home.score != null
        ? parseInt(home.score, 10)
        : null;
      const awayScore = (isFinished || isLive) && away.score != null
        ? parseInt(away.score, 10)
        : null;

      const venue = competition.venue?.fullName ?? null;
      const odds  = competition.odds?.[0];
      const spread   = parseSpreadFromDetails(odds?.details);
      const overUnder = odds?.overUnder ?? null;

      const externalId = `${league}-${event.id}`;

      await prisma.game.upsert({
        where:  { externalId },
        create: {
          externalId,
          league,
          homeTeam:     home.team.displayName,
          awayTeam:     away.team.displayName,
          homeTeamAbbr: home.team.abbreviation,
          awayTeamAbbr: away.team.abbreviation,
          homeScore,
          awayScore,
          scheduledTime: new Date(event.date),
          status,
          venue,
          spread,
          overUnder: overUnder != null ? Number(overUnder) : null,
        },
        update: {
          homeScore,
          awayScore,
          status,
          venue,
          spread,
          overUnder: overUnder != null ? Number(overUnder) : null,
          homeTeam:     home.team.displayName,
          awayTeam:     away.team.displayName,
          homeTeamAbbr: home.team.abbreviation,
          awayTeamAbbr: away.team.abbreviation,
        },
      });

      count++;
    } catch (err) {
      console.error(`Error upserting event ${event.id} for ${league}:`, err);
    }
  }

  return count;
}

export async function syncAllLeagues(): Promise<{ league: string; count: number }[]> {
  const results = await Promise.all(
    LEAGUES.map(async ({ name, url }) => {
      const count = await fetchLeague(name, url);
      return { league: name, count };
    })
  );
  return results;
}
