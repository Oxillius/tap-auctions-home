import { describe, expect, it } from "vitest";
import { formatCountdown, isFinalMinute } from "../lib/countdown";

describe("formatCountdown", () => {
  it("shows seconds in words in the final minute", () => expect(formatCountdown(53_000)).toBe("53 seconds"));
  it("drops the hours under an hour", () => expect(formatCountdown((59 * 60 + 5) * 1000)).toBe("59:05"));
  it("uses HH:MM:SS under 24h", () => expect(formatCountdown((23 * 3600 + 59 * 60 + 59) * 1000)).toBe("23:59:59"));
  it("uses days, hours, minutes and seconds at 24h", () => expect(formatCountdown(86_400_000)).toBe("1d 0h 00m 00s"));
  it("compacts longer spans", () => expect(formatCountdown((2 * 86400 + 4 * 3600 + 30) * 1000)).toBe("2d 4h 00m 30s"));
  it("flags the final minute only", () => {
    expect(isFinalMinute(59_000)).toBe(true);
    expect(isFinalMinute(60_000)).toBe(false);
    expect(isFinalMinute(0)).toBe(false);
  });
});
