"use client";

type SkillsLogoProps = {
  className?: string;
  size?: number;
};

/**
 * Designated Skills logo: hexagon badge with "S" and capability nodes.
 * Used on home Skills section and /skills page.
 */
export function SkillsLogo({ className = "", size = 48 }: SkillsLogoProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      style={{ width: size, height: size }}
      aria-hidden
    >
      <defs>
        <linearGradient id="skills-logo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00f5ff" />
          <stop offset="100%" stopColor="#a855f7" />
        </linearGradient>
        <filter id="skills-glow">
          <feGaussianBlur stdDeviation="1.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {/* Hexagon */}
      <path
        d="M32 4 L56 18 L56 46 L32 60 L8 46 L8 18 Z"
        fill="none"
        stroke="url(#skills-logo-grad)"
        strokeWidth="2"
        strokeOpacity="0.9"
        filter="url(#skills-glow)"
      />
      {/* S letter */}
      <text
        x="32"
        y="40"
        textAnchor="middle"
        className="fill-[url(#skills-logo-grad)] font-display font-bold"
        style={{
          fontSize: 28,
          fontFamily: "var(--font-display), system-ui, sans-serif",
        }}
      >
        S
      </text>
      {/* Small capability dots */}
      <circle cx="20" cy="22" r="2" fill="#00f5ff" opacity="0.8" />
      <circle cx="44" cy="22" r="2" fill="#a855f7" opacity="0.8" />
      <circle cx="14" cy="32" r="1.5" fill="#00f5ff" opacity="0.6" />
      <circle cx="50" cy="32" r="1.5" fill="#00ff88" opacity="0.6" />
      <circle cx="20" cy="44" r="1.5" fill="#ff00aa" opacity="0.6" />
      <circle cx="44" cy="44" r="1.5" fill="#3b82f6" opacity="0.6" />
    </svg>
  );
}
