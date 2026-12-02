import { isWinterTheme } from '@/config/season';

const FLAKES = [
  { left: '6%', size: 5, duration: 18, delay: -2, drift: 16, opacity: 0.42 },
  { left: '14%', size: 4, duration: 22, delay: -9, drift: -12, opacity: 0.32 },
  { left: '23%', size: 7, duration: 16, delay: -4, drift: 20, opacity: 0.38 },
  { left: '31%', size: 4, duration: 24, delay: -14, drift: 10, opacity: 0.28 },
  { left: '40%', size: 6, duration: 19, delay: -7, drift: -18, opacity: 0.36 },
  { left: '48%', size: 4, duration: 21, delay: -11, drift: 14, opacity: 0.3 },
  { left: '57%', size: 8, duration: 17, delay: -3, drift: -10, opacity: 0.34 },
  { left: '66%', size: 5, duration: 23, delay: -16, drift: 18, opacity: 0.4 },
  { left: '74%', size: 4, duration: 20, delay: -6, drift: -16, opacity: 0.28 },
  { left: '82%', size: 6, duration: 15, delay: -12, drift: 12, opacity: 0.36 },
  { left: '90%', size: 4, duration: 26, delay: -8, drift: -8, opacity: 0.3 },
  { left: '96%', size: 5, duration: 18, delay: -1, drift: 8, opacity: 0.33 },
] as const;

/**
 * A few CSS-only flakes. They do not receive clicks.
 * `prefers-reduced-motion: reduce` hides the layer in season-winter.css.
 */
export function Snowfall() {
  if (!isWinterTheme) return null;

  return (
    <div className="season-snow" aria-hidden="true">
      {FLAKES.map((flake) => (
        <span
          key={flake.left}
          className="season-snow__flake"
          style={{
            left: flake.left,
            width: flake.size,
            height: flake.size,
            opacity: flake.opacity,
            animationDuration: `${flake.duration}s`,
            animationDelay: `${flake.delay}s`,
            ['--drift' as string]: `${flake.drift}px`,
          }}
        />
      ))}
    </div>
  );
}
