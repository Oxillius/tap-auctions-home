import amazon from "../../assets/giftcards/amazon.jpg";
import starbucks from "../../assets/giftcards/starbucks.jpg";
import target from "../../assets/giftcards/target.jpg";
import apple from "../../assets/giftcards/apple.jpg";
import netflix from "../../assets/giftcards/netflix.jpg";
import doordash from "../../assets/giftcards/doordash.jpg";
import { Clock3, Flame, Heart } from "lucide-react";
import { Button } from "../ui/button";

export const PHOTOS: Record<string, string> = { Amazon: amazon, Starbucks: starbucks, Target: target, Apple: apple, Netflix: netflix, DoorDash: doordash };
import { formatCountdown } from "../../lib/countdown";
import { statusOf, BID_COST, type Auction } from "../../lib/bidding";
import { ME, useAuctions } from "./AuctionStore";

export function AuctionCard({ a, now, showBid = true }: { a: Auction; now: number; showBid?: boolean }) {
  const { bid, watchlist, toggleWatch } = useAuctions();
  const status = statusOf(a, now);
  const watched = watchlist.includes(a.id);
  const upcoming = status === "upcoming";
  const ended = status === "ended";
  const left = a.endsAt - now;
  const leading = a.lastBidder === ME;

  const timerMs = upcoming ? a.startsAt - now : left;
  const timerText = formatCountdown(timerMs);
  const timerLabel = upcoming ? `Starts in ${timerText}` : `Ends in ${timerText}`;

  return (
    <article className="flex min-w-0 flex-col overflow-hidden rounded-[20px] border border-auction-border bg-card shadow-auction">
      <div className="relative aspect-[7/5] overflow-hidden bg-muted">
        {PHOTOS[a.brand] && <img src={PHOTOS[a.brand]} alt={`${a.name} photo`} width={944} height={704} loading="lazy" className="size-full object-cover" />}
        {!upcoming && (
          <span className={`absolute left-2.5 top-2.5 inline-flex h-7 items-center gap-1 rounded-full px-2.5 text-[10px] font-bold uppercase ${ended ? "bg-muted text-muted-foreground" : "bg-auction-hot text-auction-photo-foreground"}`}>
            {!ended && <Flame className="size-3.5" fill="currentColor" aria-hidden />}
            {ended ? (leading ? "Won" : "Sold") : "Live"}
          </span>
        )}
        <button
          type="button"
          aria-label={watched ? `Remove ${a.name} from watchlist` : `Add ${a.name} to watchlist`}
          aria-pressed={watched}
          onClick={() => toggleWatch(a.id)}
          className="absolute right-2.5 top-2.5 grid size-8 place-items-center rounded-full bg-ink/25 active:scale-90"
        >
          <Heart
            className={`size-5 ${watched ? "text-auction-hot" : "text-auction-photo-foreground"}`}
            fill={watched ? "currentColor" : "none"}
            strokeWidth={2}
            aria-hidden
          />
        </button>
      </div>
      <div className="flex flex-1 flex-col px-3 pb-3.5 pt-2.5">
        <h3 className="line-clamp-2 min-h-[2.5em] font-display text-base font-bold leading-tight text-card-foreground">{a.name}</h3>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-x-1">
          <p className="font-display text-[26px] font-bold leading-tight tabular-nums text-auction-price">${a.price.toFixed(2)}</p>
          <span className="text-sm font-bold tabular-nums text-muted-foreground line-through" aria-label={`Gift card value: $${a.value}`}>${a.value % 1 === 0 ? a.value.toFixed(0) : a.value.toFixed(2)}</span>
        </div>
        <div
          className={`mt-3 flex h-9 items-center justify-center gap-2.5 rounded-full px-1.5 ${ended ? "bg-muted text-muted-foreground" : "bg-auction-hot text-auction-photo-foreground"}`}
          aria-label={ended ? "Auction ended" : timerLabel}
        >
          <Clock3 className="size-4 shrink-0" strokeWidth={2.5} aria-hidden />
          <p className="whitespace-nowrap font-mono text-[11px] font-bold leading-tight tabular-nums">{ended ? "Auction Ended" : timerText}</p>
        </div>
        {leading && !upcoming && <p className="mt-2 text-xs font-semibold text-primary">{ended ? "You won this!" : "You're the top bidder"}</p>}
        {showBid && <Button
          type="button"
          disabled={ended || upcoming}
          onClick={() => bid(a.id)}
          className="mt-3 w-full rounded-full px-2 text-xs font-bold active:scale-95 disabled:bg-muted disabled:text-muted-foreground"
        >
          {upcoming ? "Upcoming" : ended ? "Closed" : `Tap to bid · ${BID_COST} pt`}
        </Button>}
      </div>
    </article>
  );
}
