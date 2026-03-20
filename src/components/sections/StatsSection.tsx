"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { CoreStrengthsChart } from "@/components/CoreStrengthsChart";
import { StatsChart3D } from "@/components/StatsChart3D";

const STATS = [
  { value: 9, suffix: "+", label: "Projects" },
  { value: 2, suffix: "+", label: "Years experience" },
  { value: 8.6, suffix: "", label: "PG CGPA" },
  { value: 8.0, suffix: "", label: "BTech CGPA" },
];

function useCountUp(end: number, duration: number, inView: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = end / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start * 10) / 10);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [end, duration, inView]);
  return count;
}

function AnimatedCounter({ value, suffix, inView }: { value: number; suffix: string; inView: boolean }) {
  const count = useCountUp(value, 1.2, inView);
  const display = value % 1 === 0 ? Math.round(count) : count.toFixed(1);
  return (
    <span>
      {display}
      {suffix}
    </span>
  );
}

export function StatsSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const chartRef = useRef<HTMLDivElement>(null);

  return (
    <section
      id="stats"
      ref={ref}
      className="relative py-24 sm:py-32 px-6 bg-void border-t border-white/5 overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
        backgroundImage: `radial-gradient(circle at 2px 2px, rgba(0,245,255,0.4) 1px, transparent 0)`,
        backgroundSize: "32px 32px",
      }} />

      <div className="max-w-6xl mx-auto relative">
        <motion.header
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono text-neon-cyan/90 text-sm tracking-widest uppercase mb-4">
            By the numbers
          </p>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white">
            Stats & focus areas
          </h2>
          <p className="mt-4 text-slate-400 max-w-xl mx-auto">
            Key metrics and where I focus — data, AI, cloud, and product.
          </p>
        </motion.header>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: stat cards only */}
          <motion.div
            ref={chartRef}
            className="space-y-6"
            initial={{ opacity: 0, x: -24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="grid grid-cols-2 gap-4">
              {STATS.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.1 * i }}
                  className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 text-center backdrop-blur-sm hover:border-neon-cyan/25 transition-colors"
                >
                  <p className="text-3xl sm:text-4xl font-display font-bold text-neon-cyan">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} inView={isInView} />
                  </p>
                  <p className="text-slate-500 text-sm mt-1">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Core Strengths donut chart */}
          <motion.div
            className="relative flex justify-center"
            initial={{ opacity: 0, x: 24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 backdrop-blur-sm w-full max-w-[340px]">
              <CoreStrengthsChart inView={isInView} size={300} showNumbers />
            </div>
          </motion.div>
        </div>

        {/* Focus areas bar chart — placed under stats and donut */}
        <motion.div
          className="mt-14"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8 backdrop-blur-sm">
            <StatsChart3D inView={isInView} title="Focus areas" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
