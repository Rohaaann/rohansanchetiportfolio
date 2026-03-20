"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { CoreStrengthsChart } from "@/components/CoreStrengthsChart";

export function ProfessionalStrengthsSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="strengths"
      ref={ref}
      className="relative py-24 sm:py-32 px-6 bg-void border-t border-white/5 overflow-hidden"
    >
      {/* Subtle gradient / glow behind chart */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          background: "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(0, 245, 255, 0.08), transparent 70%)",
        }}
      />

      <div className="max-w-4xl mx-auto relative">
        <motion.header
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono text-neon-cyan/90 text-sm tracking-widest uppercase mb-4">
            Product mindset
          </p>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white">
            Core Professional Strengths
          </h2>
          <p className="mt-4 text-slate-400 max-w-xl mx-auto">
            Balance, leadership, and product thinking — how I show up in cross-functional teams.
          </p>
        </motion.header>

        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-10 backdrop-blur-sm">
            <CoreStrengthsChart size={320} inView={isInView} />
          </div>
        </motion.div>

        <motion.p
          className="mt-8 text-center text-slate-500 text-sm max-w-md mx-auto"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
        >
          Hover or focus a segment to see the strength and description. Each trait is equal in the mix.
        </motion.p>
      </div>
    </section>
  );
}
