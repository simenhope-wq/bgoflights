import { useState, type ReactNode } from "react";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { formatShortDate, relativeDayLabel, shiftDate, todayInOslo } from "@/lib/flights";
import { SplitFlapText } from "./SplitFlapText";

interface DateStepperProps {
  date: string;
  onShift: (days: number) => void;
  onToday: () => void;
  /**
   * Jump straight to a picked date, via the small calendar-icon popover.
   * Optional and desktop-only (see Index.tsx) — the phone stepper keeps
   * just the two arrows, since a full calendar grid is cramped there.
   */
  onPick?: (date: string) => void;
  /**
   * Anything pinned to the left of the arrows/date group — e.g. the music
   * player — via the same `absolute` trick as the calendar button on the
   * right, so it never joins this flex row and re-centres it.
   */
  leftAccessory?: ReactNode;
}

// The whole stepper is 32px tall — on desktop that matches the copy buttons,
// on a phone it keeps the control compact next to the refresh button.
// Exported so other small controls docked next to the stepper (the music
// player) match it exactly.
export const ARROW_CLASS =
  "h-8 w-8 rounded-[2px] border border-board-frame bg-board text-flap-ink transition-colors hover:bg-flap hover:text-flap-amber active:translate-y-[1px] sm:w-8";

/** YYYY-MM-DD -> a local midnight Date for the given calendar day (no UTC
 * conversion — we only ever want "the day the user clicked", not an instant). */
function parseDateLocal(date: string): Date {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(y, m - 1, d);
}

/** The inverse of parseDateLocal — a Date's own y/m/d, not its UTC fields. */
function formatDateLocal(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/** Arrows step one day at a time; the date itself is a small split-flap module. */
export function DateStepper({ date, onShift, onToday, onPick, leftAccessory }: DateStepperProps) {
  const isToday = date === todayInOslo();
  const label = relativeDayLabel(date);
  const [pickerOpen, setPickerOpen] = useState(false);

  return (
    // The "I dag" line sits above the stepper and always occupies a row, so the
    // controls below keep the exact same size when you step away from today.
    <div className="flex flex-col items-center gap-0.5">
      <div className="flex h-4 items-center justify-center sm:h-6">
        {isToday ? (
          <span className="font-signage text-[9px] uppercase tracking-[0.18em] text-flap-amber sm:text-[13px]">
            {label}
          </span>
        ) : label ? (
          // Off today, the label doubles as the way back.
          <button
            type="button"
            onClick={onToday}
            title="Tilbake til i dag"
            className="rounded-[1px] px-1 font-signage text-[9px] uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-foreground sm:text-[13px]"
          >
            {label}
          </button>
        ) : null}
      </div>

      {/* Relative only so the calendar-pick button (if any) can hang off
          the right edge via `left-full` below, without joining this flex
          row itself — joining it would widen the row and re-centre it,
          nudging the arrows/date left of where they sit without a picker. */}
      <div className="relative flex items-center gap-1.5 sm:gap-2">
        {leftAccessory ? (
          <div className="absolute right-full top-1/2 mr-1.5 -translate-y-1/2 sm:mr-2">
            {leftAccessory}
          </div>
        ) : null}

        <Button
          type="button"
          variant="outline"
          size="icon"
          aria-label="Forrige dag"
          onClick={() => onShift(-1)}
          className={ARROW_CLASS}
        >
          <ChevronLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
        </Button>

        <div
          className="flex h-8 items-center rounded-[2px] border border-board-frame px-1.5 sm:px-2.5"
          style={{
            background:
              "radial-gradient(160% 140% at 50% -15%, hsl(var(--board)) 0%, hsl(var(--board-mid)) 45%, hsl(var(--board-deep)) 100%)",
          }}
        >
          <SplitFlapText
            value={formatShortDate(date)}
            width={10}
            flipKey={date}
            className="text-[10px] leading-tight text-flap-ink sm:text-[18px]"
            ariaLabel={formatShortDate(date)}
          />
        </div>

        <Button
          type="button"
          variant="outline"
          size="icon"
          aria-label="Neste dag"
          onClick={() => onShift(1)}
          className={ARROW_CLASS}
        >
          <ChevronRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
        </Button>

        {onPick ? (
          <div className="absolute left-full top-1/2 ml-1.5 -translate-y-1/2 sm:ml-2">
            <Popover open={pickerOpen} onOpenChange={setPickerOpen}>
              <PopoverTrigger asChild>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label="Velg dato"
                  title="Velg dato"
                  className={ARROW_CLASS}
                >
                  <CalendarDays className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="end">
                <Calendar
                  mode="single"
                  selected={parseDateLocal(date)}
                  defaultMonth={parseDateLocal(date)}
                  onSelect={(picked) => {
                    if (!picked) return;
                    onPick(formatDateLocal(picked));
                    setPickerOpen(false);
                  }}
                  // Matches what Avinor actually publishes (see buildBoard in
                  // backend/src/routes/flights.ts): ~48h of history, 14 days
                  // of schedule forward. Days outside that just won't have
                  // data, so there is no point letting the picker land there.
                  fromDate={parseDateLocal(shiftDate(todayInOslo(), -2))}
                  toDate={parseDateLocal(shiftDate(todayInOslo(), 14))}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>
        ) : null}
      </div>
    </div>
  );
}
