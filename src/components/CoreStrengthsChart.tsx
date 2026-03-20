"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState, useMemo } from "react";

// ---------------------------------------------------------------------------
// Data: six professional traits with descriptions and display % (content mapping)
// Equal balance = 17% each (6×17=102, so one segment can be 16% for 100% total)
// ---------------------------------------------------------------------------
export const CORE_STRENGTHS = [
  {
    id: "collaborator",
    label: "Collaborator",
    description: "Cross-functional alignment",
    color: "#00f5ff",
    percent: 17,
  },
  {
    id: "problem-solver",
    label: "Problem Solver",
    description: "Structured thinking & innovation",
    color: "#3b82f6",
    percent: 17,
  },
  {
    id: "communicator",
    label: "Communicator",
    description: "Clear articulation & storytelling",
    color: "#a855f7",
    percent: 17,
  },
  {
    id: "team-oriented",
    label: "Team Oriented",
    description: "Collective success mindset",
    color: "#00ff88",
    percent: 16,
  },
  {
    id: "analytical",
    label: "Analytical",
    description: "Data-driven decision making",
    color: "#06b6d4",
    percent: 17,
  },
  {
    id: "leader",
    label: "Leader",
    description: "Ownership & direction",
    color: "#ff00aa",
    percent: 16,
  },
] as const;

const SEGMENT_COUNT = CORE_STRENGTHS.length;
const SEGMENT_ANGLE = 360 / SEGMENT_COUNT; // 60° each

// ---------------------------------------------------------------------------
// SVG: compute donut segment path (inner + outer arc)
// ---------------------------------------------------------------------------
function getSegmentPath(
  index: number,
  innerR: number,
  outerR: number,
  cx: number,
  cy: number
): string {
  const startDeg = index * SEGMENT_ANGLE - 90; // start from top
  const endDeg = (index + 1) * SEGMENT_ANGLE - 90;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const x = (r: number, deg: number) => cx + r * Math.cos(toRad(deg));
  const y = (r: number, deg: number) => cy + r * Math.sin(toRad(deg));

  const x1o = x(outerR, startDeg);
  const y1o = y(outerR, startDeg);
  const x2o = x(outerR, endDeg);
  const y2o = y(outerR, endDeg);
  const x1i = x(innerR, startDeg);
  const y1i = y(innerR, startDeg);
  const x2i = x(innerR, endDeg);
  const y2i = y(innerR, endDeg);

  const largeArc = SEGMENT_ANGLE > 180 ? 1 : 0;
  return [
    `M ${x1o} ${y1o}`,
    `A ${outerR} ${outerR} 0 ${largeArc} 1 ${x2o} ${y2o}`,
    `L ${x2i} ${y2i}`,
    `A ${innerR} ${innerR} 0 ${largeArc} 0 ${x1i} ${y1i}`,
    "Z",
  ].join(" ");
}

// ---------------------------------------------------------------------------
// Segment label position (outside the ring)
// ---------------------------------------------------------------------------
function getLabelPosition(
  index: number,
  labelR: number,
  cx: number,
  cy: number
): { x: number; y: number; angle: number } {
  const midDeg = (index + 0.5) * SEGMENT_ANGLE - 90;
  const rad = (midDeg * Math.PI) / 180;
  return {
    x: cx + labelR * Math.cos(rad),
    y: cy + labelR * Math.sin(rad),
    angle: midDeg,
  };
}

// Position for number inside segment (midpoint of ring)
function getNumberPosition(
  index: number,
  midR: number,
  cx: number,
  cy: number
): { x: number; y: number } {
  const midDeg = (index + 0.5) * SEGMENT_ANGLE - 90;
  const rad = (midDeg * Math.PI) / 180;
  return {
    x: cx + midR * Math.cos(rad),
    y: cy + midR * Math.sin(rad),
  };
}

type CoreStrengthsChartProps = {
  /** Size of the chart (width/height). Default 320. */
  size?: number;
  /** Optional: trigger animations when this is true (e.g. from useInView). */
  inView?: boolean;
  /** Show percentage numbers on each segment. */
  showNumbers?: boolean;
  /** Optional: className for the wrapper. */
  className?: string;
};

export function CoreStrengthsChart({
  size = 320,
  inView = true,
  showNumbers = false,
  className = "",
}: CoreStrengthsChartProps) {
  const chartRef = useRef<SVGSVGElement>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [tooltipPos, setTooltipPos] = useState<{ x: number; y: number } | null>(null);
  const isInView = useInView(chartRef, { once: true, margin: "-80px" });
  const shouldAnimate = inView && isInView;

  const cx = size / 2;
  const cy = size / 2;
  const strokeWidth = Math.max(8, size * 0.06);
  const innerR = (size / 2) * 0.35;
  const outerR = (size / 2) * 0.48;
  const midR = (innerR + outerR) / 2;
  const labelR = (size / 2) * 0.62;

  const segmentPaths = useMemo(
    () =>
      CORE_STRENGTHS.map((_, i) =>
        getSegmentPath(i, innerR, outerR, cx, cy)
      ),
    [innerR, outerR, cx, cy]
  );

  const handleSegmentMouseEnter = (id: string, e: React.MouseEvent) => {
    setHoveredId(id);
    const rect = chartRef.current?.getBoundingClientRect();
    if (rect) {
      setTooltipPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    }
  };

  const handleSegmentMouseMove = (e: React.MouseEvent) => {
    if (!hoveredId) return;
    const rect = chartRef.current?.getBoundingClientRect();
    if (rect) setTooltipPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleSegmentMouseLeave = () => {
    setHoveredId(null);
    setTooltipPos(null);
  };

  const hoveredTrait = hoveredId
    ? CORE_STRENGTHS.find((t) => t.id === hoveredId)
    : null;

  return (
    <div
      className={`relative mx-auto w-full max-w-[320px] aspect-square ${className}`}
      style={{ maxWidth: size }}
    >
      <motion.svg
        ref={chartRef}
        viewBox={`0 0 ${size} ${size}`}
        className="w-full h-full overflow-visible"
        initial={{ opacity: 0, scale: 0.92 }}
        animate={shouldAnimate ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        onMouseLeave={handleSegmentMouseLeave}
        onMouseMove={handleSegmentMouseMove}
      >
        {/* Glassmorphism / glow background circle */}
        <defs>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="segment-glow">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feFlood floodOpacity="0.4" />
            <feComposite in2="blur" operator="in" />
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <motion.circle
          cx={cx}
          cy={cy}
          r={outerR + 12}
          fill="rgba(255,255,255,0.02)"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="1"
          initial={{ opacity: 0 }}
          animate={shouldAnimate ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
        />

        {/* Donut segments */}
        {CORE_STRENGTHS.map((trait, i) => {
          const isHovered = hoveredId === trait.id;
          return (
            <motion.path
              key={trait.id}
              d={segmentPaths[i]}
              fill={trait.color}
              fillOpacity={isHovered ? 0.45 : 0.18}
              stroke={trait.color}
              strokeWidth={isHovered ? 2 : 1}
              strokeOpacity={isHovered ? 0.9 : 0.5}
              filter={isHovered ? "url(#segment-glow)" : undefined}
              initial={{ opacity: 0 }}
              animate={shouldAnimate ? { opacity: 1 } : {}}
              transition={{
                opacity: { duration: 0.4, delay: 0.1 + i * 0.06 },
              }}
              onMouseEnter={(e) => handleSegmentMouseEnter(trait.id, e)}
              onFocus={() => setHoveredId(trait.id)}
              onBlur={() => setHoveredId(null)}
              tabIndex={0}
              role="button"
              aria-label={`${trait.label}: ${trait.description}`}
              className="cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-void transition-all duration-300"
              style={{
                transformOrigin: `${cx}px ${cy}px`,
              }}
              whileHover={{
                scale: 1.03,
                transition: { duration: 0.2 },
              }}
              whileTap={{ scale: 0.98 }}
            />
          );
        })}

        {/* Numbers inside segments (when showNumbers) */}
        {showNumbers &&
          CORE_STRENGTHS.map((trait, i) => {
            const pos = getNumberPosition(i, midR, cx, cy);
            const isHovered = hoveredId === trait.id;
            return (
              <motion.text
                key={`num-${trait.id}`}
                x={pos.x}
                y={pos.y}
                textAnchor="middle"
                dominantBaseline="middle"
                initial={{ opacity: 0 }}
                animate={shouldAnimate ? { opacity: 1 } : {}}
                transition={{ duration: 0.3, delay: 0.35 + i * 0.05 }}
                className="select-none font-mono font-semibold pointer-events-none"
                style={{
                  fontSize: Math.max(11, size * 0.038),
                  fill: isHovered ? "#fff" : "rgba(255,255,255,0.9)",
                }}
              >
                {trait.percent}%
              </motion.text>
            );
          })}

        {/* Center text */}
        <motion.g
          initial={{ opacity: 0 }}
          animate={shouldAnimate ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
        >
          <circle
            cx={cx}
            cy={cy}
            r={innerR - 4}
            fill="rgba(10,10,15,0.85)"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="1"
          />
          <text
            x={cx}
            y={cy - 6}
            textAnchor="middle"
            className="fill-slate-300 font-display font-semibold text-sm"
            style={{ fontSize: size * 0.045 }}
          >
            Core
          </text>
          <text
            x={cx}
            y={cy + 10}
            textAnchor="middle"
            className="fill-slate-500 font-mono text-xs"
            style={{ fontSize: size * 0.032 }}
          >
            Strengths
          </text>
        </motion.g>

        {/* Labels around the ring (staggered animation) */}
        {CORE_STRENGTHS.map((trait, i) => {
          const pos = getLabelPosition(i, labelR, cx, cy);
          const isHovered = hoveredId === trait.id;
          return (
            <motion.g
              key={`label-${trait.id}`}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={shouldAnimate ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.35, delay: 0.25 + i * 0.06 }}
              style={{ transformOrigin: `${pos.x}px ${pos.y}px` }}
            >
              <text
                x={pos.x}
                y={pos.y}
                textAnchor="middle"
                className={`select-none font-mono transition-colors duration-200 ${
                  isHovered ? "fill-white" : "fill-slate-500"
                }`}
                style={{
                  fontSize: Math.max(10, size * 0.028),
                  pointerEvents: "none",
                }}
              >
                {trait.label}
              </text>
            </motion.g>
          );
        })}
      </motion.svg>

      {/* Tooltip: follows pointer (or centered when focus-only) */}
      <AnimatePresence>
        {hoveredTrait && (
          <motion.div
            className="pointer-events-none absolute z-10 rounded-xl border border-white/10 bg-void/95 px-4 py-3 shadow-xl backdrop-blur-md"
            initial={{ opacity: 0, y: 4, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            style={{
              left: tooltipPos
                ? Math.min(Math.max(tooltipPos.x + 12, 8), size - 208)
                : "50%",
              top: tooltipPos ? tooltipPos.y - 56 : "100%",
              transform: tooltipPos ? undefined : "translate(-50%, 8px)",
              maxWidth: 200,
            }}
          >
            <p
              className="font-display font-semibold text-white text-sm"
              style={{ color: hoveredTrait.color }}
            >
              {hoveredTrait.label}
            </p>
            <p className="text-slate-400 text-xs mt-0.5">
              {hoveredTrait.description}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
