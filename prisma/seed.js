const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();
async function main() {
  await prisma.rating.deleteMany();
  await prisma.game.deleteMany();
  const now = new Date();
  const d = (daysOffset, hours = 19, mins = 0) => {
    const dt = new Date(now);
    dt.setDate(dt.getDate() + daysOffset);
    dt.setHours(hours, mins, 0, 0);
    return dt;
  };
  const g1 = await prisma.game.create({ data: { league:"NFL", homeTeam:"Kansas City Chiefs", awayTeam:"San Francisco 49ers", homeTeamAbbr:"KC", awayTeamAbbr:"SF", homeScore:25, awayScore:22, scheduledTime:d(-14,18,30), actualStartTime:d(-14,18,35), spread:"Chiefs -3.5", overUnder:47.5, status:"final", venue:"Arrowhead Stadium" }});
  const g2 = await prisma.game.create({ data: { league:"NFL", homeTeam:"Dallas Cowboys", awayTeam:"Philadelphia Eagles", homeTeamAbbr:"DAL", awayTeamAbbr:"PHI", homeScore:17, awayScore:28, scheduledTime:d(-7,20,0), actualStartTime:d(-7,20,3), spread:"Eagles -4.0", overUnder:44.0, status:"final", venue:"AT&T Stadium" }});
  await prisma.game.create({ data: { league:"NFL", homeTeam:"Buffalo Bills", awayTeam:"Miami Dolphins", homeTeamAbbr:"BUF", awayTeamAbbr:"MIA", scheduledTime:d(3,13,0), spread:"Bills -6.5", overUnder:49.5, status:"upcoming", venue:"Highmark Stadium" }});
  const g4 = await prisma.game.create({ data: { league:"NBA", homeTeam:"Boston Celtics", awayTeam:"Milwaukee Bucks", homeTeamAbbr:"BOS", awayTeamAbbr:"MIL", homeScore:118, awayScore:109, scheduledTime:d(-3,19,30), actualStartTime:d(-3,19,32), spread:"Celtics -7.5", overUnder:224.5, status:"final", venue:"TD Garden" }});
  const g5 = await prisma.game.create({ data: { league:"NBA", homeTeam:"Los Angeles Lakers", awayTeam:"Golden State Warriors", homeTeamAbbr:"LAL", awayTeamAbbr:"GSW", homeScore:112, awayScore:115, scheduledTime:d(-1,22,0), actualStartTime:d(-1,22,5), spread:"Warriors -2.5", overUnder:228.0, status:"final", venue:"Crypto.com Arena" }});
  await prisma.game.create({ data: { league:"NBA", homeTeam:"Denver Nuggets", awayTeam:"Oklahoma City Thunder", homeTeamAbbr:"DEN", awayTeamAbbr:"OKC", scheduledTime:d(1,21,0), spread:"Nuggets -4.0", overUnder:218.5, status:"upcoming", venue:"Ball Arena" }});
  const g7 = await prisma.game.create({ data: { league:"MLB", homeTeam:"New York Yankees", awayTeam:"Boston Red Sox", homeTeamAbbr:"NYY", awayTeamAbbr:"BOS", homeScore:7, awayScore:4, scheduledTime:d(-5,19,5), actualStartTime:d(-5,19,8), spread:"Yankees -1.5", overUnder:8.5, status:"final", venue:"Yankee Stadium" }});
  await prisma.game.create({ data: { league:"MLB", homeTeam:"Los Angeles Dodgers", awayTeam:"San Diego Padres", homeTeamAbbr:"LAD", awayTeamAbbr:"SD", scheduledTime:d(2,22,10), spread:"Dodgers -1.5", overUnder:7.5, status:"upcoming", venue:"Dodger Stadium" }});
  const g9 = await prisma.game.create({ data: { league:"NCAAB", homeTeam:"Duke Blue Devils", awayTeam:"North Carolina Tar Heels", homeTeamAbbr:"DUKE", awayTeamAbbr:"UNC", homeScore:74, awayScore:69, scheduledTime:d(-10,21,0), actualStartTime:d(-10,21,2), spread:"Duke -5.5", overUnder:142.5, status:"final", venue:"Cameron Indoor Stadium" }});
  const g10 = await prisma.game.create({ data: { league:"NCAAF", homeTeam:"Alabama Crimson Tide", awayTeam:"Georgia Bulldogs", homeTeamAbbr:"ALA", awayTeamAbbr:"UGA", homeScore:31, awayScore:27, scheduledTime:d(-21,15,30), actualStartTime:d(-21,15,33), spread:"Alabama -3.0", overUnder:51.5, status:"final", venue:"Bryant-Denny Stadium" }});
  await prisma.game.create({ data: { league:"NCAAF", homeTeam:"Ohio State Buckeyes", awayTeam:"Michigan Wolverines", homeTeamAbbr:"OSU", awayTeamAbbr:"MICH", scheduledTime:d(5,12,0), spread:"Ohio State -7.5", overUnder:45.5, status:"upcoming", venue:"Ohio Stadium" }});
  const ratings = [
    [g1.id, [{excitement:9,competitiveness:8,qualityOfPlay:8,overallEnjoyment:9,storylineDrama:9,comment:"Absolutely electric finish. Mahomes came through again!"},{excitement:8,competitiveness:9,qualityOfPlay:7,overallEnjoyment:8,storylineDrama:8,comment:"Back and forth the whole way."},{excitement:10,competitiveness:9,qualityOfPlay:9,overallEnjoyment:10,storylineDrama:10,comment:"Instant classic. This is why we watch football."},{excitement:7,competitiveness:8,qualityOfPlay:8,overallEnjoyment:7,storylineDrama:7,comment:null}]],
    [g2.id, [{excitement:6,competitiveness:5,qualityOfPlay:7,overallEnjoyment:6,storylineDrama:6,comment:"Cowboys just couldn't get it together."},{excitement:7,competitiveness:6,qualityOfPlay:8,overallEnjoyment:7,storylineDrama:5,comment:null},{excitement:5,competitiveness:4,qualityOfPlay:7,overallEnjoyment:5,storylineDrama:4,comment:"Expected a closer game."}]],
    [g4.id, [{excitement:8,competitiveness:7,qualityOfPlay:9,overallEnjoyment:8,storylineDrama:7,comment:"Tatum was unconscious in the second half."},{excitement:7,competitiveness:7,qualityOfPlay:8,overallEnjoyment:8,storylineDrama:6,comment:null},{excitement:9,competitiveness:8,qualityOfPlay:9,overallEnjoyment:9,storylineDrama:8,comment:"Defense was suffocating."}]],
    [g5.id, [{excitement:9,competitiveness:10,qualityOfPlay:8,overallEnjoyment:10,storylineDrama:9,comment:"Steph Curry reminder of why he's the greatest shooter ever."},{excitement:10,competitiveness:9,qualityOfPlay:9,overallEnjoyment:10,storylineDrama:10,comment:"Down to the last possession."},{excitement:8,competitiveness:9,qualityOfPlay:8,overallEnjoyment:9,storylineDrama:8,comment:null},{excitement:9,competitiveness:8,qualityOfPlay:9,overallEnjoyment:9,storylineDrama:9,comment:"Can't believe the ending."}]],
    [g7.id, [{excitement:7,competitiveness:6,qualityOfPlay:8,overallEnjoyment:7,storylineDrama:8,comment:"Yankees pulled away comfortably."},{excitement:8,competitiveness:7,qualityOfPlay:7,overallEnjoyment:8,storylineDrama:8,comment:null}]],
    [g9.id, [{excitement:9,competitiveness:9,qualityOfPlay:8,overallEnjoyment:10,storylineDrama:10,comment:"The atmosphere in Cameron Indoor is unmatched."},{excitement:10,competitiveness:9,qualityOfPlay:9,overallEnjoyment:10,storylineDrama:10,comment:"Greatest rivalry in college basketball."},{excitement:8,competitiveness:8,qualityOfPlay:8,overallEnjoyment:9,storylineDrama:9,comment:null},{excitement:9,competitiveness:10,qualityOfPlay:7,overallEnjoyment:9,storylineDrama:9,comment:"Heart in throat the entire second half."}]],
    [g10.id, [{excitement:8,competitiveness:9,qualityOfPlay:8,overallEnjoyment:8,storylineDrama:9,comment:"SEC showdown lived up to the billing."},{excitement:9,competitiveness:8,qualityOfPlay:9,overallEnjoyment:9,storylineDrama:8,comment:null},{excitement:7,competitiveness:8,qualityOfPlay:7,overallEnjoyment:7,storylineDrama:8,comment:"Georgia had a chance to tie with 2 minutes left."}]],
  ];
  for (const [gameId, rs] of ratings) {
    for (const r of rs) await prisma.rating.create({ data: { gameId, ...r } });
  }
  console.log("Seeded successfully!");
}
main().catch(console.error).finally(() => prisma.$disconnect());
