const COLORS = ["red", "gold", "green"] as const;
const DELAYS = ["", "d2", "d1", "d3"] as const;

interface FestiveLightsProps {
  /** How many bulbs along the wire — enough to look continuous on a wide
   *  desktop board without being wasteful on a phone. */
  count?: number;
}

/**
 * A string of fairy lights hanging under the top status bar — wire plus a
 * row of twinkling bulbs, cycling red/gold/green with a staggered delay so
 * they don't all flash in lockstep. December only.
 */
export function FestiveLights({ count = 28 }: FestiveLightsProps) {
  const bulbs = Array.from({ length: count }, (_, i) => ({
    color: COLORS[i % COLORS.length],
    delay: DELAYS[i % DELAYS.length],
  }));

  return (
    <div className="festive-wire" aria-hidden="true">
      <div className="absolute inset-x-0 top-0 flex justify-between px-4 sm:px-8">
        {bulbs.map((bulb, i) => (
          <span key={i} className={`festive-bulb ${bulb.color} ${bulb.delay}`} />
        ))}
      </div>
    </div>
  );
}
