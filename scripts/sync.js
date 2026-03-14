// Run with: node scripts/sync.js
// Requires DATABASE_URL in .env (loaded automatically via dotenv or prisma)

const path = require("path");
// Load .env from project root
require("fs").existsSync(path.join(__dirname, "../.env")) &&
  require("fs")
    .readFileSync(path.join(__dirname, "../.env"), "utf8")
    .split("\n")
    .forEach((line) => {
      const [key, ...rest] = line.split("=");
      if (key && rest.length) {
        const val = rest.join("=").trim().replace(/^"|"$/g, "");
        if (!process.env[key.trim()]) process.env[key.trim()] = val;
      }
    });

const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const LEAGUES = [
  { name: "NFL",   url: "https://site.api.espn.com/apis/site/v2/sports/football/nfl/scoreboard" },
  { name: "NBA",   url: "https://site.api.espn.com/apis/site/v2/sports/basketball/nba/scoreboard" },
  { name: "MLB",   url: "https://site.api.espn.com/apis/site/v2/sports/baseball/mlb/scoreboard" },
  { name: "NCAAB", url: "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard" },
  { name: "NCAAF", url: "https://site.api.espn.com/apis/site/v2/sports/football/college-football/scoreboard" },
];

function mapStatus(state) {
  if (state === "pre")  return "upcoming";
  if (state === "in")   return "live";
  if (state === "post") return "final";
  return "upcoming";
}

function parseSpread(details) {
  if (!details) return null;
  return details.trim() || null;
}

async function fetchLeague(name, url) {
  console.log(`\nFetching ${name}...`);
  let data;
  try {
    const res = await fetch(url);
    if (!res.ok) { console.error(`  ✗ HTTP ${res.status}`); return 0; }
    data = await res.json();
  } catch (err) {
    console.error(`  ✗ Fetch error:`, err.message);
    return 0;
  }

  const events = data.events ?? [];
  console.log(`  Found ${events.length} event(s)`);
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

      const homeScore = (isFinished || isLive) && home.score != null ? parseInt(home.score, 10) : null;
      const awayScore = (isFinished || isLive) && away.score != null ? parseInt(away.score, 10) : null;

      const venue     = competition.venue?.fullName ?? null;
      const odds      = competition.odds?.[0];
      const spread    = parseSpread(odds?.details);
      const overUnder = odds?.overUnder != null ? Number(odds.overUnder) : null;

      const externalId = `${name}-${event.id}`;

      await prisma.game.upsert({
        where:  { externalId },
        create: {
          externalId,
          league:       name,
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
          overUnder,
        },
        update: {
          homeScore,
          awayScore,
          status,
          venue,
          spread,
          overUnder,
          homeTeam:     home.team.displayName,
          awayTeam:     away.team.displayName,
          homeTeamAbbr: home.team.abbreviation,
          awayTeamAbbr: away.team.abbreviation,
        },
      });

      count++;
      console.log(`  ✓ ${away.team.abbreviation} @ ${home.team.abbreviation} [${status}]`);
    } catch (err) {
      console.error(`  ✗ Error on event ${event.id}:`, err.message);
    }
  }

  return count;
}

async function main() {
  console.log("=== Gridiron Ratings — ESPN Sync ===");
  let total = 0;
  for (const { name, url } of LEAGUES) {
    const n = await fetchLeague(name, url);
    total += n;
  }
  console.log(`\n✅ Done — ${total} game(s) upserted across all leagues.`);
}

main()
  .catch((err) => { console.error("Fatal:", err); process.exit(1); })
  .finally(() => prisma.$disconnect());
