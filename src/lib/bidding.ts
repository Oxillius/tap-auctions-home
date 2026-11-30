export type Auction = {
  id: string;
  brand: string;
  category: "Gift Cards" | "Electronics" | "Bids" | "Home & Kitchen" | "Tools" | "Gaming";
  name: string;
  value: number;
  price: number;
  startsAt: number;
  endsAt: number;
  lastBidder: string | null;
  /** Merchandising flag: shown when "Hot Items Only" is on. */
  hot?: boolean;
};

/** Each bid costs this many points. */
export const BID_COST = 1;
/** Each bid raises the price by this many dollars. */
export const BID_INCREMENT = 0.01;
/** A bid placed with less time left than this resets the clock to it. */
export const BID_EXTEND_MS = 15_000;

export type AuctionStatus = "upcoming" | "live" | "ended";

export function statusOf(a: Auction, now: number): AuctionStatus {
  if (now < a.startsAt) return "upcoming";
  if (now >= a.endsAt) return "ended";
  return "live";
}

export type BidResult =
  { ok: true; auction: Auction; points: number } | { ok: false; reason: "not-live" | "no-points" };

export function placeBid(a: Auction, points: number, now: number, bidder: string): BidResult {
  if (statusOf(a, now) !== "live") return { ok: false, reason: "not-live" };
  if (points < BID_COST) return { ok: false, reason: "no-points" };
  return {
    ok: true,
    points: points - BID_COST,
    auction: {
      ...a,
      price: Math.round((a.price + BID_INCREMENT) * 100) / 100,
      endsAt: Math.max(a.endsAt, now + BID_EXTEND_MS),
      lastBidder: bidder,
    },
  };
}
