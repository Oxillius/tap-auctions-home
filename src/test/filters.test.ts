import { describe, expect, it } from "vitest";
import type { Auction } from "../lib/bidding";
import {
  DEFAULT_FILTERS,
  PRICE_MAX,
  bidsLeftMatches,
  matchesFilters,
  timeLeftMatches,
} from "../lib/filters";

const NOW = 1_000_000;
const MIN = 60_000;
const HOUR = 3_600_000;

const auction = (over: Partial<Auction> = {}): Auction => ({
  id: "1",
  brand: "Amazon",
  category: "Gift Cards",
  name: "$50 Amazon Gift Card",
  value: 50,
  price: 3.42,
  startsAt: NOW - 3600_000,
  endsAt: NOW + 45_000,
  lastBidder: null,
  ...over,
});

describe("time left buckets", () => {
  it("keeps a 45 second auction in under 1 hour only", () => {
    const a = auction();
    expect(timeLeftMatches(a, NOW, "any")).toBe(true);
    expect(timeLeftMatches(a, NOW, "lt1h")).toBe(true);
    expect(timeLeftMatches(a, NOW, "1to6h")).toBe(false);
    expect(timeLeftMatches(a, NOW, "gt24h")).toBe(false);
  });

  it("puts a 3 hour auction in the 1 – 6 hour bucket", () => {
    const a = auction({ endsAt: NOW + 3 * HOUR });
    expect(timeLeftMatches(a, NOW, "lt1h")).toBe(false);
    expect(timeLeftMatches(a, NOW, "1to6h")).toBe(true);
    expect(timeLeftMatches(a, NOW, "6to24h")).toBe(false);
  });

  it("drops upcoming and ended auctions from any timed bucket", () => {
    const upcoming = auction({ startsAt: NOW + HOUR, endsAt: NOW + 5 * HOUR });
    const ended = auction({ endsAt: NOW - 1 });
    expect(timeLeftMatches(upcoming, NOW, "1to6h")).toBe(false);
    expect(timeLeftMatches(ended, NOW, "lt1h")).toBe(false);
    expect(timeLeftMatches(ended, NOW, "any")).toBe(true);
  });
});

describe("bids remaining buckets", () => {
  it("matches the 240 point balance against 50+ only", () => {
    expect(bidsLeftMatches(240, "gt50")).toBe(true);
    expect(bidsLeftMatches(240, "26to50")).toBe(false);
    expect(bidsLeftMatches(240, "lt10")).toBe(false);
  });

  it("puts 5 points in under 10 and 25 in 10 – 25", () => {
    expect(bidsLeftMatches(5, "lt10")).toBe(true);
    expect(bidsLeftMatches(25, "10to25")).toBe(true);
    expect(bidsLeftMatches(26, "10to25")).toBe(false);
    expect(bidsLeftMatches(26, "26to50")).toBe(true);
  });
});

describe("matchesFilters", () => {
  it("passes everything with the default filters", () => {
    expect(matchesFilters(auction(), NOW, 240, [], DEFAULT_FILTERS)).toBe(true);
  });

  it("respects the price range and treats the ceiling as open ended", () => {
    expect(matchesFilters(auction(), NOW, 240, [], { ...DEFAULT_FILTERS, min: 5 })).toBe(false);
    expect(matchesFilters(auction(), NOW, 240, [], { ...DEFAULT_FILTERS, max: 3 })).toBe(false);
    expect(matchesFilters(auction(), NOW, 240, [], { ...DEFAULT_FILTERS, max: PRICE_MAX })).toBe(true);
  });

  it("shows only hot items when that switch is on", () => {
    expect(matchesFilters(auction(), NOW, 240, [], { ...DEFAULT_FILTERS, hotOnly: true })).toBe(false);
    expect(
      matchesFilters(auction({ hot: true }), NOW, 240, [], { ...DEFAULT_FILTERS, hotOnly: true }),
    ).toBe(true);
  });

  it("shows only watchlisted items when that switch is on", () => {
    const f = { ...DEFAULT_FILTERS, watchOnly: true };
    expect(matchesFilters(auction(), NOW, 240, [], f)).toBe(false);
    expect(matchesFilters(auction(), NOW, 240, ["1"], f)).toBe(true);
  });

  it("filters by category", () => {
    const f = { ...DEFAULT_FILTERS, category: "Electronics" };
    expect(matchesFilters(auction(), NOW, 240, [], f)).toBe(false);
    expect(matchesFilters(auction({ category: "Electronics" }), NOW, 240, [], f)).toBe(true);
  });
});
