import { useId } from "react";

// Theme -> color palette for procedurally rendered gift art.
const THEME_COLORS = {
  rose: { base: "#f9639e", light: "#ffc2d9", deep: "#7a1740", accent: "#e63c7f" },
  gold: { base: "#e9c363", light: "#faf0cf", deep: "#87591e", accent: "#c9982f" },
  blush: { base: "#ffe0ec", light: "#fff5f8", deep: "#df5c85", accent: "#f9639e" },
  wood: { base: "#c99a6b", light: "#e8cca6", deep: "#7a5230", accent: "#a97a4a" },
  floral: { base: "#f5bdd0", light: "#ffe0ec", deep: "#a92455", accent: "#ec8fac" },
  festive: { base: "#e63c7f", light: "#ffc2d9", deep: "#5c1030", accent: "#c92766" },
  classic: { base: "#ffffff", light: "#fff5f8", deep: "#7a1740", accent: "#e63c7f" },
  pastel: { base: "#fbe3ea", light: "#fff0f5", deep: "#c93868", accent: "#df5c85" },
};

/**
 * Renders a stylised, procedurally-generated gift illustration.
 * Used in place of photography throughout the dummy catalogue.
 */
export default function GiftArt({ type = "giftbox", theme = "rose", className = "", animated = true }) {
  const uid = useId().replace(/:/g, "");
  const c = THEME_COLORS[theme] || THEME_COLORS.rose;

  const baseId = `base-${uid}`;
  const glowId = `glow-${uid}`;

  const defs = (
    <defs>
      <linearGradient id={baseId} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor={c.light} />
        <stop offset="55%" stopColor={c.base} />
        <stop offset="100%" stopColor={c.deep} />
      </linearGradient>
      <filter id={glowId} x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="3" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
  );

  const hearts = animated && (
    <g className="opacity-90">
      <path d="M168 40c-2-4-8-4-8 1c0 2 3 3 8 5c5-2 8-3 8-5c0-5-6-5-8-1z" fill={c.accent} className="animate-sparkle" style={{ animationDelay: "0.3s" }} />
      <path d="M28 130c-1.4-2.6-5.6-2.6-5.6 0.7c0 1.3 2 2 5.6 3.3c3.6-1.3 5.6-2 5.6-3.3c0-3.3-4.2-3.3-5.6-0.7z" fill={c.accent} className="animate-sparkle" style={{ animationDelay: "1s" }} />
    </g>
  );

  if (type === "giftbox") {
    return (
      <svg viewBox="0 0 200 180" className={className} role="img" aria-label="Gift box illustration">
        {defs}
        <rect x="40" y="80" width="120" height="80" rx="4" fill={`url(#${baseId})`} filter={`url(#${glowId})`} />
        <rect x="40" y="80" width="120" height="18" fill={c.deep} opacity="0.25" />
        <rect x="90" y="80" width="20" height="80" fill={c.accent} opacity="0.85" />
        <rect x="20" y="62" width="160" height="20" rx="4" fill={c.accent} />
        <path d="M100 62c-10-24-46-24-46-4c0 8 18 4 46 4z" fill={c.light} stroke={c.deep} strokeWidth="1.5" />
        <path d="M100 62c10-24 46-24 46-4c0 8-18 4-46 4z" fill={c.light} stroke={c.deep} strokeWidth="1.5" />
        {hearts}
      </svg>
    );
  }

  if (type === "mug") {
    return (
      <svg viewBox="0 0 200 180" className={className} role="img" aria-label="Mug illustration">
        {defs}
        <rect x="55" y="55" width="80" height="85" rx="10" fill={`url(#${baseId})`} filter={`url(#${glowId})`} />
        <path d="M135,70 h18 a16,16 0 0 1 0,55 h-18" fill="none" stroke={c.deep} strokeWidth="9" />
        <path d="M70,60 q30,-16 55,0" stroke={c.light} strokeWidth="4" fill="none" opacity="0.7" />
        <path d="M75,95 q20,14 45,0" stroke={c.deep} strokeWidth="2.5" fill="none" opacity="0.5" />
        {hearts}
      </svg>
    );
  }

  if (type === "frame") {
    return (
      <svg viewBox="0 0 200 180" className={className} role="img" aria-label="Photo frame illustration">
        {defs}
        <rect x="45" y="30" width="110" height="120" rx="4" fill={c.deep} />
        <rect x="55" y="40" width="90" height="100" rx="2" fill={`url(#${baseId})`} filter={`url(#${glowId})`} />
        <rect x="65" y="52" width="70" height="60" rx="2" fill={c.light} opacity="0.85" />
        <path d="M75 100l14-16 12 12 18-22 16 26z" fill={c.accent} opacity="0.55" />
        <rect x="90" y="150" width="20" height="14" fill={c.deep} />
        <rect x="70" y="164" width="60" height="6" rx="3" fill={c.deep} />
        {hearts}
      </svg>
    );
  }

  if (type === "cushion") {
    return (
      <svg viewBox="0 0 200 180" className={className} role="img" aria-label="Cushion illustration">
        {defs}
        <path
          d="M40,50 Q100,25 160,50 Q185,100 160,140 Q100,165 40,140 Q15,100 40,50 Z"
          fill={`url(#${baseId})`}
          filter={`url(#${glowId})`}
        />
        <path d="M40,50 Q100,70 160,50 M40,140 Q100,120 160,140 M40,50 Q60,100 40,140 M160,50 Q140,100 160,140"
          stroke={c.deep} strokeWidth="1.5" fill="none" opacity="0.35" />
        <path d="M85 100c-8-14-30-6-22 10c5 10 22 16 37 22c15-6 32-12 37-22c8-16-14-24-22-10c-4 7-15 7-15 7s-11 0-15-7z" fill={c.accent} opacity="0.9" />
        {hearts}
      </svg>
    );
  }

  if (type === "lamp") {
    return (
      <svg viewBox="0 0 200 180" className={className} role="img" aria-label="LED lamp illustration">
        {defs}
        <rect x="65" y="140" width="70" height="16" rx="4" fill={c.deep} />
        <rect x="90" y="120" width="20" height="24" fill={c.deep} opacity="0.6" />
        <path d="M60 60c0-30 24-45 40-45s40 15 40 45c0 35-25 55-40 60c-15-5-40-25-40-60z" fill={`url(#${baseId})`} filter={`url(#${glowId})`} opacity="0.9" />
        <circle cx="100" cy="62" r="26" fill={c.light} opacity="0.5" />
        <path d="M85 55c5-10 25-10 30 0" stroke={c.deep} strokeWidth="2" fill="none" opacity="0.5" />
        {hearts}
      </svg>
    );
  }

  if (type === "keychain") {
    return (
      <svg viewBox="0 0 200 180" className={className} role="img" aria-label="Keychain illustration">
        {defs}
        <circle cx="100" cy="40" r="16" fill="none" stroke={c.deep} strokeWidth="6" />
        <rect x="70" y="60" width="60" height="90" rx="12" fill={`url(#${baseId})`} filter={`url(#${glowId})`} />
        <circle cx="100" cy="105" r="18" fill="none" stroke={c.light} strokeWidth="2" opacity="0.6" />
        <path d="M100 95c-4-8-16-3-11 5c2 4 8 7 11 9c3-2 9-5 11-9c5-8-7-13-11-5z" fill={c.accent} />
        {hearts}
      </svg>
    );
  }

  if (type === "diary") {
    return (
      <svg viewBox="0 0 200 180" className={className} role="img" aria-label="Diary illustration">
        {defs}
        <rect x="55" y="30" width="90" height="120" rx="6" fill={`url(#${baseId})`} filter={`url(#${glowId})`} />
        <rect x="55" y="30" width="14" height="120" rx="4" fill={c.deep} opacity="0.5" />
        <rect x="95" y="20" width="4" height="24" fill={c.deep} />
        <path d="M75 70h50M75 88h50M75 106h30" stroke={c.deep} strokeWidth="2" opacity="0.4" strokeLinecap="round" />
        {hearts}
      </svg>
    );
  }

  if (type === "dome") {
    return (
      <svg viewBox="0 0 200 180" className={className} role="img" aria-label="Decorative dome illustration">
        {defs}
        <ellipse cx="100" cy="150" rx="42" ry="10" fill={c.deep} opacity="0.3" />
        <rect x="70" y="140" width="60" height="14" rx="4" fill={c.deep} />
        <path d="M55 140c0-45 20-80 45-80s45,35 45,80" fill="none" stroke={c.light} strokeWidth="3" opacity="0.5" />
        <path d="M55 140c0-45 20-80 45-80s45 35 45 80z" fill={c.light} opacity="0.18" />
        <path d="M100 70c-10 20-4 40 0 55c4-15 10-35 0-55z" fill={`url(#${baseId})`} filter={`url(#${glowId})`} />
        <path d="M100 70c-14 6-16 18-8 22c5 2 8-2 8-2s3 4 8 2c8-4 6-16-8-22z" fill={c.accent} opacity="0.9" />
        {hearts}
      </svg>
    );
  }

  return null;
}
