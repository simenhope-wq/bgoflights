import { cn } from "@/lib/utils";
import { useNow } from "@/hooks/use-now";

const formatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Oslo",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

/**
 * Horizontal center of each of the six flap cells in clock-mount-6.png, as
 * a percentage of the image's own width — measured directly off the photo
 * (cells sit left-to-right: H, H, M, M, S, S). Vertical center is shared,
 * since all six sit in the same row.
 */
const CELL_CENTER_X = [15.1, 28.75, 42.1, 55.4, 68.6, 82.0];
const CELL_CENTER_Y = 68.2;

/** Same per-cell pixel size as the old 4-digit housing (that one rendered
 *  at 170px wide, where each cell was ~16.5% of the width ≈ 28px) — this
 *  photo's cells are proportionally narrower (~12.75% of its own width),
 *  so the whole thing is rendered wider to keep each cell, and the digit
 *  size, the same as before rather than shrinking to fit six into the old
 *  footprint. */
const CLOCK_WIDTH_PX = 220;

/**
 * The hanging digital clock, built from an actual photo the user supplied
 * of a ceiling-mounted split-flap style display (pole, mounting brackets,
 * six recessed flap cells — room for HH:MM:SS) rather than a hand-drawn
 * approximation — the digits are laid directly on top of it, positioned at
 * each cell's centre. Text uses the board's own font (the body default,
 * IBM Plex Mono via font-mono) and weight, same as every other flap digit
 * on the page, rather than a different clock-specific style.
 */
export function SevenSegmentClock({ className }: { className?: string }) {
  const now = useNow(1_000);
  const value = formatter.format(new Date(now)); // "HH:MM:SS"
  const digits = [...value].filter((ch) => ch !== ":");

  return (
    <div className={cn("relative", className)} style={{ width: `${CLOCK_WIDTH_PX}px` }}>
      <img
        src="/clock-mount-6.png"
        alt=""
        aria-hidden="true"
        className="block w-full h-auto"
        style={{ filter: "drop-shadow(0 18px 28px rgba(0,0,0,0.45))" }}
      />
      <span className="sr-only">{`Klokken er ${value}`}</span>
      {digits.map((d, i) => {
        // Last two cells are the seconds — 30% smaller than the HH:MM
        // digits, by request.
        const isSeconds = i >= 4;
        return (
          <span
            key={i}
            aria-hidden="true"
            className="absolute font-mono font-bold"
            style={{
              left: `${CELL_CENTER_X[i]}%`,
              top: `${CELL_CENTER_Y}%`,
              transform: "translate(-50%, -50%)",
              fontSize: isSeconds ? "21px" : "30px",
              lineHeight: 1,
              // A bit off pure white — reads as slightly dimmer/greyer
              // against the black cell rather than stark bright white.
              color: "hsl(0 0% 80%)",
            }}
          >
            {d}
          </span>
        );
      })}
    </div>
  );
}
