export interface GameWithRatings {
  id: string; externalId: string | null; league: string; homeTeam: string; awayTeam: string;
  homeTeamAbbr: string; awayTeamAbbr: string; homeScore: number | null;
  awayScore: number | null; scheduledTime: string; actualStartTime: string | null;
  spread: string | null; overUnder: number | null; status: string; venue: string | null;
  createdAt: string; updatedAt: string; ratings: RatingType[];
  _count?: { ratings: number };
}
export interface RatingType {
  id: string; gameId: string; excitement: number; competitiveness: number;
  qualityOfPlay: number; overallEnjoyment: number; storylineDrama: number;
  comment: string | null; createdAt: string;
}
export interface AggregateRatings {
  excitement: number; competitiveness: number; qualityOfPlay: number;
  overallEnjoyment: number; storylineDrama: number; fanScore: number; count: number;
}
export function computeAggregates(ratings: RatingType[]): AggregateRatings | null {
  if (!ratings || ratings.length === 0) return null;
  const avg = (key: keyof Omit<RatingType, "id"|"gameId"|"comment"|"createdAt">) =>
    ratings.reduce((s, r) => s + (r[key] as number), 0) / ratings.length;
  const excitement = avg("excitement"), competitiveness = avg("competitiveness"),
    qualityOfPlay = avg("qualityOfPlay"), overallEnjoyment = avg("overallEnjoyment"),
    storylineDrama = avg("storylineDrama");
  return { excitement, competitiveness, qualityOfPlay, overallEnjoyment, storylineDrama,
    fanScore: (excitement+competitiveness+qualityOfPlay+overallEnjoyment+storylineDrama)/5,
    count: ratings.length };
}
export const LEAGUE_CONFIG: Record<string, {color:string;bgColor:string;textColor:string}> = {
  NFL:   {color:"#e11d48",bgColor:"rgba(225,29,72,0.15)",textColor:"#fb7185"},
  NBA:   {color:"#c2410c",bgColor:"rgba(194,65,12,0.15)",textColor:"#fb923c"},
  MLB:   {color:"#1d4ed8",bgColor:"rgba(29,78,216,0.15)",textColor:"#60a5fa"},
  NCAAB: {color:"#7c3aed",bgColor:"rgba(124,58,237,0.15)",textColor:"#a78bfa"},
  NCAAF: {color:"#065f46",bgColor:"rgba(6,95,70,0.15)",textColor:"#34d399"},
};
export const STATUS_CONFIG: Record<string, {label:string;color:string;dot:string}> = {
  upcoming: {label:"Upcoming",color:"text-slate-400",dot:"bg-slate-500"},
  live:     {label:"LIVE",color:"text-turf-400",dot:"bg-turf-400 animate-pulse"},
  final:    {label:"Final",color:"text-slate-300",dot:"bg-slate-400"},
};
export function formatScore(s: number) { return s.toFixed(1); }
export function getScoreColor(s: number) {
  if(s>=8.5) return "text-turf-400";
  if(s>=7) return "text-gold-400";
  if(s>=5) return "text-ember-400";
  return "text-slate-400";
}
export function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric",hour:"numeric",minute:"2-digit",timeZoneName:"short"});
}
export function formatShortDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US",{month:"short",day:"numeric"});
}
