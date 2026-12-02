// Brand icon (kiwi slice): colours, ring sizes and 14 seeds measured from the original PNG logo.
// Inline SVG: sharp at any size, no extra download. The favicon is the same drawing (src/app/icon.svg).
// Fixed brand artwork, so its colours are not theme tokens.
const SEED_ANGLES = Array.from({ length: 14 }, (_, i) => 180 / 14 + (360 / 14) * i);

export function BrandIcon({ size = 28, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="-177 -177 354 354" aria-hidden="true" className={className}>
      <circle r="176.5" fill="#6b4a2b" />
      <circle r="157.5" fill="#8cc63f" />
      <circle r="126.5" fill="#a6d65a" />
      <circle r="46.5" fill="#f4f7d9" />
      <g fill="#1d1a14">
        {SEED_ANGLES.map((a) => (
          <ellipse key={a} cy="-80.5" rx="6" ry="13" transform={`rotate(${a.toFixed(2)})`} />
        ))}
      </g>
    </svg>
  );
}
