/** Formats remaining milliseconds: "53 seconds" under a minute, MM:SS under an hour, HH:MM:SS under 24h, compact "2d 4h 05m 30s" at 24h or more. */
export function formatCountdown(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000));
  const pad = (n: number) => String(n).padStart(2, "0");
  if (total >= 86400) {
    const d = Math.floor(total / 86400);
    const h = Math.floor((total % 86400) / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    return `${d}d ${h}h ${pad(m)}m ${pad(s)}s`;
  }
  if (total < 60) return `${total} ${total === 1 ? "second" : "seconds"}`;
  if (total < 3600) return `${pad(Math.floor(total / 60))}:${pad(total % 60)}`;
  return `${pad(Math.floor(total / 3600))}:${pad(Math.floor((total % 3600) / 60))}:${pad(total % 60)}`;
}

export function isFinalMinute(ms: number): boolean {
  return ms > 0 && ms < 60_000;
}
