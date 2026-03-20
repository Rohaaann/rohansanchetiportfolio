"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export const CHART_DATA = [
  { label: "Data & Analytics", value: 92, color: "#00f5ff" },
  { label: "AI / ML", value: 85, color: "#ff00aa" },
  { label: "Cloud", value: 80, color: "#3b82f6" },
  { label: "Product & SRS", value: 88, color: "#00ff88" },
  { label: "Development", value: 82, color: "#a855f7" },
];

type StatsChart3DProps = {
  inView?: boolean;
  compact?: boolean;
  title?: string;
};

function Bar3D({
  label,
  value,
  color,
  index,
  inView,
}: {
  label: string;
  value: number;
  color: string;
  index: number;
  inView: boolean;
}) {
  const heightPercent = (value / 100) * 100;

  return (
    <motion.div
      className="flex flex-col items-center flex-1 min-w-0"
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay: index * 0.08 }}
    >
      <div className="w-full flex flex-col items-center justify-end" style={{ height: "100px" }}>
        <motion.div
          className="w-full max-w-[56px] rounded-t-md border border-white/20 relative overflow-hidden"
          style={{
            boxShadow: `0 -4px 12px ${color}40, inset 0 1px 0 rgba(255,255,255,0.2)`,
          }}
          initial={{ height: 0 }}
          animate={inView ? { height: `${heightPercent}%` } : { height: 0 }}
          transition={{ duration: 0.9, delay: 0.2 + index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(180deg, ${color} 0%, ${color}dd 50%, ${color}99 100%)`,
            }}
          />
          {/* Top highlight for 3D effect */}
          <div
            className="absolute top-0 left-0 right-0 h-1 rounded-t-md opacity-60"
            style={{ background: `linear-gradient(90deg, transparent, ${color}, transparent)` }}
          />
        </motion.div>
      </div>
      <span className="text-slate-500 text-[10px] sm:text-xs mt-2 text-center font-mono truncate w-full">
        {label}
      </span>
      <span className="text-white/80 text-xs font-mono mt-0.5">{value}%</span>
    </motion.div>
  );
}

export function StatsChart3D({ inView: inViewProp, compact = false, title = "Focus areas" }: StatsChart3DProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -50px 0px" });
  // Use parent's inView when provided, so chart animates with section; otherwise use own ref
  const inView = inViewProp !== undefined ? inViewProp : isInView;

  return (
    <div ref={ref} className="w-full">
      {title && (
        <p className="font-mono text-neon-cyan/80 text-xs uppercase tracking-wider mb-4">
          {title}
        </p>
      )}
      <div
        className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 sm:p-6 backdrop-blur-sm min-h-[200px]"
        style={{
          perspective: "500px",
          transform: "rotateX(12deg)",
          transformStyle: "preserve-3d",
          boxShadow: "0 20px 40px -15px rgba(0,0,0,0.4)",
        }}
      >
        <div
          className="flex items-end justify-between gap-2 sm:gap-3"
          style={{ height: compact ? "120px" : "160px" }}
        >
          {CHART_DATA.map((bar, i) => (
            <Bar3D
              key={bar.label}
              label={bar.label}
              value={bar.value}
              color={bar.color}
              index={i}
              inView={inView}
            />
          ))}
        </div>
        <p className="text-slate-500 text-[10px] sm:text-xs text-center mt-4 font-mono">
          Data & analytics · dashboards & insights
        </p>
      </div>
    </div>
  );
}
