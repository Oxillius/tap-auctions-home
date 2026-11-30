import { describe, it, expect } from "vitest";
import { placeBid, type Auction } from "../lib/bidding";

const base: Auction = { id: "1", brand: "A", category: "Gift Cards", name: "x", value: 50, price: 1.5, startsAt: 0, endsAt: 100_000, lastBidder: null };

describe("placeBid", () => {
  it("costs 1 point and raises price by 1 cent", () => {
    const r = placeBid(base, 10, 50_000, "me");
    expect(r.ok && r.points).toBe(9);
    expect(r.ok && r.auction.price).toBe(1.51);
    expect(r.ok && r.auction.lastBidder).toBe("me");
  });
  it("resets the clock to 15 seconds when less time is left", () => {
    const r = placeBid(base, 10, 95_000, "me");
    expect(r.ok && r.auction.endsAt).toBe(110_000);
  });
  it("leaves the clock alone with more than 15 seconds left", () => {
    const r = placeBid(base, 10, 10_000, "me");
    expect(r.ok && r.auction.endsAt).toBe(100_000);
  });
  it("refuses without points", () => {
    expect(placeBid(base, 0, 50_000, "me")).toEqual({ ok: false, reason: "no-points" });
  });
  it("refuses on ended or upcoming auctions", () => {
    expect(placeBid(base, 10, 100_000, "me").ok).toBe(false);
    expect(placeBid({ ...base, startsAt: 60_000 }, 10, 50_000, "me").ok).toBe(false);
  });
});
