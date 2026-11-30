import amazon from "../../assets/giftcards/amazon.jpg";
import starbucks from "../../assets/giftcards/starbucks.jpg";
import target from "../../assets/giftcards/target.jpg";
import apple from "../../assets/giftcards/apple.jpg";
import netflix from "../../assets/giftcards/netflix.jpg";
import doordash from "../../assets/giftcards/doordash.jpg";
import { Clock3, Flame, Gavel, Heart } from "lucide-react";
import { Button } from "../ui/button";

const PHOTOS: Record<string, string> = { Amazon: amazon, Starbucks: starbucks, Target: target, Apple: apple, Netflix: netflix, DoorDash: doordash };
import { formatCountdown, isFinalMinute } from "../../lib/countdown";
import { statusOf, BID_COST, type Auction } from "../../lib/bidding";
import { ME, useAuctions } from "./AuctionStore";

export function AuctionCard({ a, now, showBid = true }: { a: Auction; now: number; showBid?: boolean }) {
  const { bid, bids } = useAuctions();
  const bidCount = bids.filter((record) => record.auctionId === a.id).length;
  const status = statusOf(a, now);
  const upcoming = status === "upcoming";
  const ended = status === "ended";
  const left = a.endsAt - now;
  const urgent = status === "live" && isFinalMinute(left);
  const leading = a.lastBidder === ME;

  const timerMs = upcoming ? a.startsAt - now : left;
  const timerText = ended ? "Sold" : formatCountdown(timerMs);
  const timerLabel = upcoming ? `Starts in ${timerText}` : ended ? "Sold" : `Ends in ${timerText}`;
  // The compact "2d 4h 05m 30s" form is too wide to share a row with the bids pill.
  const stacked = !ended && timerMs >= 86_400_000;

  const bidsPill = (
    <span className="flex items-center justify-center gap-1 rounded-full bg-auction-bids px-2 py-1.5 text-[11px] font-bold text-auction-bids-foreground">
      <Gavel className="size-4 shrink-0" fill="currentColor" aria-hidden />
      {bidCount} {bidCount === 1 ? "Bid" : "Bids"}
    </span>
  );

  const timerPill = (
    <div className={`flex min-w-0 items-center justify-center gap-1 rounded-full px-1.5 py-1.5 ${ended ? "bg-muted text-muted-foreground" : urgent ? "bg-auction-timer text-urgent" : "bg-auction-timer text-auction-timer-foreground"}`} aria-label={timerLabel}>
      <Clock3 className="size-4 shrink-0" strokeWidth={2.5} aria-hidden />
      <p className="whitespace-nowrap font-mono text-[11px] font-bold leading-tight tabular-nums">{timerText}</p>
    </div>
  );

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
        <Heart className="absolute right-3 top-3 size-6 text-auction-photo-foreground drop-shadow-sm" strokeWidth={2} aria-hidden />
      </div>
      <div className="flex flex-1 flex-col px-3 pb-3.5 pt-2.5">
        <h3 className="line-clamp-2 min-h-[2.5em] font-display text-base font-bold leading-tight text-card-foreground">{a.name}</h3>
        <div className="mt-2 flex flex-wrap items-baseline justify-between gap-x-1">
          <p className="font-display text-[26px] font-bold leading-tight tabular-nums text-auction-price">${a.price.toFixed(2)}</p>
          <span className="text-xs font-bold tabular-nums text-muted-foreground line-through" aria-label={`Gift card value: $${a.value}`}>${a.value.toFixed(2)}</span>
        </div>
        {stacked ? (
          <div className="mt-3 flex flex-col gap-1.5">
            <div className="self-start">{bidsPill}</div>
            {timerPill}
          </div>
        ) : (
          <div className="mt-3 grid h-9 grid-cols-[auto_minmax(0,1fr)] items-stretch gap-1.5">
            {bidsPill}
            {timerPill}
          </div>
        )}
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
