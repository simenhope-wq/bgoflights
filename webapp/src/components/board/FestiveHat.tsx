import { cn } from "@/lib/utils";

interface FestiveHatProps {
  className?: string;
}

/** A small tilted Santa hat, perched on the FLESLAND title. December only. */
export function FestiveHat({ className }: FestiveHatProps) {
  return (
    <svg
      viewBox="0 0 120 100"
      aria-hidden="true"
      className={cn("pointer-events-none", className)}
    >
      <path
        d="M16 76 C 20 44 44 14 74 14 C 96 14 110 34 108 58 L 97 58 C 96 46 90 38 82 35 C 90 48 94 62 94 76 Z"
        fill="#c9202c"
      />
      <path d="M82 35 C 90 48 94 62 94 76 L 78 76 C 80 60 80 46 74 34 Z" fill="#9c1621" />
      <rect x="8" y="68" width="94" height="22" rx="11" fill="#fdfcf7" />
      <circle cx="103" cy="62" r="11" fill="#fdfcf7" />
    </svg>
  );
}
