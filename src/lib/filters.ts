import { statusOf, type Auction } from "./bidding";

export type TimeLeft = "any" | "lt1h" | "1to6h" | "6to24h" | "gt24h";
export type BidsLeft = "any" | "lt10" | "10to25" | "26to50" | "gt50";

/** A max price of this value means "no upper limit". */
export const PRICE_MAX = 100;

export type Filters = {
  category: string;
  min: number;
  max: number;
  timeLeft: TimeLeft;
  bidsLeft: BidsLeft;
  hotOnly: boolean;
  watchOnly: boolean;
};

export const DEFAULT_FILTERS: Filters = {
  category: "All",
  min: 0,
  max: PRICE_MAX,
  timeLeft: "any",
  bidsLeft: "any",
  hotOnly: false,
  watchOnly: false,
};

const HOUR = 3_600_000;

export function timeLeftMatches(a: Auction, now: number, t: TimeLeft): boolean {
  if (t === "any") return true;
  if (statusOf(a, now) !== "live") return false;
  const left = a.endsAt - now;
  if (t === "lt1h") return left <= HOUR;
  if (t === "1to6h") return left > HOUR && left <= 6 * HOUR;
  if (t === "6to24h") return left > 6 * HOUR && left <= 24 * HOUR;
  return left > 24 * HOUR;
}

/** "Bids remaining" is the bidder's own balance: each bid costs one point. */
export function bidsLeftMatches(points: number, b: BidsLeft): boolean {
  if (b === "any") return true;
  if (b === "lt10") return points < 10;
  if (b === "10to25") return points >= 10 && points <= 25;
  if (b === "26to50") return points >= 26 && points <= 50;
  return points > 50;
}

export function matchesFilters(
  a: Auction,
  now: number,
  points: number,
  watchlist: string[],
  f: Filters,
): boolean {
  if (f.category !== "All" && a.category !== f.category) return false;
  if (a.price < f.min) return false;
  if (f.max < PRICE_MAX && a.price > f.max) return false;
  if (!timeLeftMatches(a, now, f.timeLeft)) return false;
  if (!bidsLeftMatches(points, f.bidsLeft)) return false;
  if (f.hotOnly && a.hot !== true) return false;
  if (f.watchOnly && !watchlist.includes(a.id)) return false;
  return true;
}
