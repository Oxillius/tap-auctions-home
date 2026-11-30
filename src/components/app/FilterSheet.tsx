import { useEffect, useRef, useState } from "react";
import { Check, Flame, Heart, X } from "lucide-react";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
} from "../ui/drawer";
import { Switch } from "../ui/switch";
import { CATEGORIES, CATEGORY_ICONS } from "../../lib/categories";
import { DEFAULT_FILTERS, PRICE_MAX, type BidsLeft, type Filters, type TimeLeft } from "../../lib/filters";

const TIME_LEFT: Array<{ label: string; value: TimeLeft }> = [
  { label: "Any", value: "any" },
  { label: "< 1 Hour", value: "lt1h" },
  { label: "1 – 6 Hours", value: "1to6h" },
  { label: "6 – 24 Hours", value: "6to24h" },
  { label: "24+ Hours", value: "gt24h" },
];

const BIDS_LEFT: Array<{ label: string; value: BidsLeft }> = [
  { label: "Any", value: "any" },
  { label: "< 10", value: "lt10" },
  { label: "10 – 25", value: "10to25" },
  { label: "26 – 50", value: "26to50" },
  { label: "50+", value: "gt50" },
];

export function FilterSheet({
  open,
  onOpenChange,
  value,
  onApply,
  onClear,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  value: Filters;
  onApply: (f: Filters) => void;
  onClear: () => void;
}) {
  const [draft, setDraft] = useState<Filters>(value);

  useEffect(() => {
    if (open) setDraft(value);
  }, [open, value]);

  const set = <K extends keyof Filters>(k: K, v: Filters[K]) => setDraft((d) => ({ ...d, [k]: v }));

  return (
    <Drawer open={open} onOpenChange={onOpenChange} direction="bottom" shouldScaleBackground={false}>
      <DrawerContent className="max-h-[92dvh] rounded-t-[28px] border-0 bg-background px-4">
        <DrawerHeader className="grid-cols-[minmax(0,1fr)_auto] items-center gap-3 p-0 pb-1 pt-2 text-left">
          <DrawerTitle className="font-display text-2xl font-semibold tracking-tight text-foreground">
            Filters
          </DrawerTitle>
          <button
            type="button"
            aria-label="Close filters"
            onClick={() => onOpenChange(false)}
            className="grid size-8 shrink-0 place-items-center rounded-[12px] border border-border bg-card text-foreground shadow-xs"
          >
            <X className="size-4" strokeWidth={2} aria-hidden />
          </button>
        </DrawerHeader>
        <DrawerDescription className="sr-only">
          Narrow the auctions shown on this screen, then apply them.
        </DrawerDescription>

        <div className="-mx-4 min-h-0 flex-1 overflow-y-auto px-4 pb-1">
          <Section title="Category">
            <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
              {CATEGORIES.map((c) => {
                const Icon = CATEGORY_ICONS[c];
                const active = draft.category === c;
                return (
                  <button
                    key={c}
                    type="button"
                    aria-pressed={active}
                    onClick={() => set("category", c)}
                    className={`flex min-w-[76px] shrink-0 flex-col items-center gap-1 rounded-2xl border px-3 py-2.5 text-xs font-semibold ${active ? "border-ink bg-ink text-background" : "border-border bg-card text-foreground"}`}
                  >
                    <Icon className="size-5" strokeWidth={1.8} aria-hidden />
                    <span className="grid h-4 place-items-center">
                      {active && <Check className="size-3.5" strokeWidth={3} aria-hidden />}
                    </span>
                    <span>{c}</span>
                  </button>
                );
              })}
            </div>
          </Section>

          <Section title="Price Range">
            <div className="flex items-center gap-4">
              <RangeSlider
                min={0}
                max={PRICE_MAX}
                step={1}
                value={[draft.min, draft.max]}
                onChange={([mn, mx]) => setDraft((d) => ({ ...d, min: mn, max: mx }))}
              />
              <div className="flex w-48 shrink-0 items-center gap-1.5">
                <PriceInput
                  label="Minimum price"
                  value={draft.min}
                  max={PRICE_MAX}
                  onChange={(v) => setDraft((d) => ({ ...d, min: Math.min(v, d.max) }))}
                />
                <span className="shrink-0 text-muted-foreground">–</span>
                <PriceInput
                  label="Maximum price"
                  value={draft.max}
                  max={PRICE_MAX}
                  suffix={draft.max >= PRICE_MAX ? "+" : undefined}
                  onChange={(v) => setDraft((d) => ({ ...d, max: Math.max(v, d.min) }))}
                />
              </div>
            </div>
          </Section>

          <Section title="Time Left">
            <PillRow options={TIME_LEFT} value={draft.timeLeft} onChange={(v) => set("timeLeft", v)} />
          </Section>

          <Section title="Bids Remaining">
            <PillRow options={BIDS_LEFT} value={draft.bidsLeft} onChange={(v) => set("bidsLeft", v)} />
          </Section>

          <Section title="Show Only">
            <div className="grid grid-cols-2 gap-2">
              <Toggle icon={<Flame className="size-4 shrink-0 text-auction-hot" aria-hidden />} label="Hot Items Only">
                <Switch
                  checked={draft.hotOnly}
                  onCheckedChange={(v) => set("hotOnly", v)}
                  aria-label="Hot items only"
                />
              </Toggle>
              <Toggle icon={<Heart className="size-4 shrink-0" aria-hidden />} label="Watchlist Only">
                <Switch
                  checked={draft.watchOnly}
                  onCheckedChange={(v) => set("watchOnly", v)}
                  aria-label="Watchlist only"
                />
              </Toggle>
            </div>
          </Section>
        </div>

        <div className="flex gap-2 pb-[max(env(safe-area-inset-bottom),1rem)] pt-3">
          <button
            type="button"
            onClick={() => {
              onApply(draft);
              onOpenChange(false);
            }}
            className="h-11 min-w-0 flex-1 rounded-[14px] bg-ink text-sm font-bold text-background active:scale-[0.99]"
          >
            Apply Filters
          </button>
          <button
            type="button"
            onClick={() => {
              setDraft(DEFAULT_FILTERS);
              onClear();
            }}
            className="h-11 shrink-0 rounded-[14px] border border-border bg-card px-5 text-sm font-bold text-foreground"
          >
            Clear All
          </button>
        </div>
      </DrawerContent>
    </Drawer>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-5">
      <h2 className="font-display text-sm font-bold text-foreground">{title}</h2>
      <div className="mt-2.5">{children}</div>
    </section>
  );
}

function PillRow<T extends string>({
  options,
  value,
  onChange,
}: {
  options: Array<{ label: string; value: T }>;
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
      {options.map((o) => {
        const active = value === o.value;
        return (
          <Pill key={o.value} active={active} onClick={() => onChange(o.value)}>
            {active && <Check className="size-3.5" strokeWidth={3} aria-hidden />}
            {o.label}
          </Pill>
        );
      })}
    </div>
  );
}

function Pill({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-[12px] border px-3 py-1.5 text-sm font-semibold ${active ? "border-ink bg-ink text-background" : "border-border bg-card text-foreground"}`}
    >
      {children}
    </button>
  );
}

function Toggle({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-2 rounded-2xl border border-border bg-card px-3 py-2.5">
      {icon}
      <span className="min-w-0 flex-1 text-xs font-semibold leading-tight text-foreground">{label}</span>
      {children}
    </div>
  );
}

function PriceInput({
  label,
  value,
  max,
  suffix,
  onChange,
}: {
  label: string;
  value: number;
  max: number;
  suffix?: string | undefined;
  onChange: (v: number) => void;
}) {
  const [text, setText] = useState(String(value));

  useEffect(() => {
    setText(String(value));
  }, [value]);

  return (
    <label className="flex h-9 min-w-0 flex-1 items-center gap-1 rounded-[12px] border border-border bg-card px-2.5 text-sm font-semibold text-foreground">
      <span className="shrink-0 text-muted-foreground">$</span>
      <input
        type="text"
        inputMode="numeric"
        spellCheck={false}
        aria-label={label}
        value={text}
        onChange={(e) => {
          const t = e.target.value.replace(/[^0-9]/g, "").slice(0, 4);
          setText(t);
          onChange(t === "" ? 0 : Math.min(max, Number(t)));
        }}
        onBlur={() => setText(String(value))}
        className="min-w-0 flex-1 bg-transparent tabular-nums outline-hidden"
      />
      {suffix && <span className="shrink-0 text-muted-foreground">{suffix}</span>}
    </label>
  );
}

function RangeSlider({
  min,
  max,
  step,
  value,
  onChange,
}: {
  min: number;
  max: number;
  step: number;
  value: [number, number];
  onChange: (v: [number, number]) => void;
}) {
  const track = useRef<HTMLDivElement | null>(null);
  const dragging = useRef<0 | 1 | null>(null);
  const pct = (v: number) => ((v - min) / (max - min)) * 100;

  const at = (clientX: number) => {
    const el = track.current;
    if (!el) return value[0];
    const r = el.getBoundingClientRect();
    const t = Math.max(0, Math.min(1, (clientX - r.left) / r.width));
    return Math.round((min + t * (max - min)) / step) * step;
  };

  return (
    <div ref={track} className="relative h-9 min-w-0 flex-1">
      <div className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-input" />
      <div
        className="absolute top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-ink"
        style={{ left: `${pct(value[0])}%`, right: `${100 - pct(value[1])}%` }}
      />
      {([0, 1] as const).map((i) => (
        <button
          key={i}
          type="button"
          role="slider"
          aria-label={i === 0 ? "Minimum price handle" : "Maximum price handle"}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={value[i]}
          onPointerDown={(e) => {
            dragging.current = i;
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            if (dragging.current !== i) return;
            const v = at(e.clientX);
            if (i === 0) onChange([Math.min(v, value[1]), value[1]]);
            else onChange([value[0], Math.max(v, value[0])]);
          }}
          onPointerUp={() => {
            dragging.current = null;
          }}
          onPointerCancel={() => {
            dragging.current = null;
          }}
          onKeyDown={(e) => {
            const d = e.key === "ArrowLeft" ? -step : e.key === "ArrowRight" ? step : 0;
            if (!d) return;
            e.preventDefault();
            if (i === 0) onChange([Math.max(min, Math.min(value[0] + d, value[1])), value[1]]);
            else onChange([value[0], Math.min(max, Math.max(value[1] + d, value[0]))]);
          }}
          className="absolute top-1/2 size-5 -translate-x-1/2 -translate-y-1/2 touch-none rounded-full border-2 border-ink bg-card shadow-sm"
          style={{ left: `${pct(value[i])}%` }}
        />
      ))}
    </div>
  );
}
