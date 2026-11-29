/**
 * Gentle falling snow over the whole page — three parallax depths, purely
 * decorative (aria-hidden, pointer-events: none so it never steals a click),
 * rendered only during December (see isChristmasSeason in lib/flights.ts).
 */
export function FestiveSnow() {
  return (
    <div className="festive-snow" aria-hidden="true">
      <div className="layer s3" />
      <div className="layer s2" />
      <div className="layer s1" />
    </div>
  );
}
