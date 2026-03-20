"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { SkillsLogo } from "@/components/SkillsLogo";
import { ONE_LINE, TECHNICAL_TAGS, GENERAL_TAGS } from "@/data/skills";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.03, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, scale: 0.9 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

function TagCloud({
  tags,
  inView,
  label,
  accent = "neon-cyan",
}: {
  tags: string[];
  inView: boolean;
  label: string;
  accent?: "neon-cyan" | "neon-magenta";
}) {
  return (
    <div>
      <p className={`font-mono text-sm tracking-wider uppercase mb-3 ${accent === "neon-magenta" ? "text-neon-magenta/80" : "text-neon-cyan/80"}`}>
        {label}
      </p>
      <motion.div
        variants={container}
        initial="hidden"
        animate={inView ? "show" : "hidden"}
        className="flex flex-wrap gap-2 sm:gap-3"
      >
        {tags.map((tag) => (
          <motion.span
            key={tag}
            variants={item}
            className="inline-flex items-center rounded-lg border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-slate-300 font-mono hover:border-neon-cyan/30 hover:text-neon-cyan/90 transition-colors"
          >
            {tag}
          </motion.span>
        ))}
      </motion.div>
    </div>
  );
}

export function SkillsSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="skills"
      ref={ref}
      className="relative py-24 sm:py-32 px-6 bg-void border-t border-white/5 overflow-hidden"
    >
      <div className="max-w-4xl mx-auto relative">
        <motion.header
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="flex justify-center mb-6">
            <SkillsLogo size={56} className="shrink-0" />
          </div>
          <p className="font-mono text-neon-cyan/90 text-sm tracking-widest uppercase mb-4">
            Skills
          </p>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white">
            AI Product Manager – Skill set
          </h2>
          <p className="mt-4 text-slate-400 max-w-2xl mx-auto">
            {ONE_LINE}
          </p>
        </motion.header>

        <div className="space-y-10">
          <TagCloud tags={TECHNICAL_TAGS} inView={isInView} label="Technical" accent="neon-cyan" />
          <TagCloud tags={GENERAL_TAGS} inView={isInView} label="General" accent="neon-magenta" />
        </div>

        <motion.div
          className="mt-10 text-center"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.4 }}
        >
          <Link
            href="/skills"
            className="inline-flex items-center gap-2 text-neon-cyan hover:underline text-sm font-medium"
          >
            View detailed skill breakdown →
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
