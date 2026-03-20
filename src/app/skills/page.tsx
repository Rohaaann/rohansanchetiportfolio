"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { SkillsLogo } from "@/components/SkillsLogo";
import { ONE_LINE, TECHNICAL_GROUPS, GENERAL_GROUPS } from "@/data/skills";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

function GroupCard({
  group,
}: {
  group: { id: string; title: string; icon: string; items: string[] };
}) {
  return (
    <motion.article
      variants={item}
      className="group relative rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6 backdrop-blur-sm hover:border-neon-cyan/25 hover:bg-white/[0.04] transition-all duration-300"
    >
      <div className="flex items-center gap-3 mb-4">
        <span className="font-mono text-neon-cyan/70 text-lg">{group.icon}</span>
        <h2 className="text-lg font-semibold text-white font-display">
          {group.title}
        </h2>
      </div>
      <ul className="space-y-2">
        {group.items.map((point) => (
          <li
            key={point}
            className="text-slate-400 text-sm leading-relaxed flex gap-2"
          >
            <span className="text-neon-cyan/50 shrink-0 mt-1.5 w-1 h-1 rounded-full bg-current" />
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </motion.article>
  );
}

export default function SkillsPage() {
  return (
    <main className="min-h-screen pt-20">
      <section className="relative py-24 sm:py-32 px-6 bg-void">
        <div className="max-w-5xl mx-auto relative">
          <motion.header
            className="text-center mb-14"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex justify-center mb-6">
              <SkillsLogo size={64} className="shrink-0" />
            </div>
            <p className="font-mono text-neon-cyan/90 text-sm tracking-widest uppercase mb-4">
              Skills
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white">
              AI Product Manager – Skill set
            </h1>
            <p className="mt-6 text-slate-400 max-w-3xl mx-auto text-lg leading-relaxed">
              {ONE_LINE}
            </p>
          </motion.header>

          {/* Technical */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-14"
          >
            <h2 className="font-mono text-neon-cyan/90 text-sm tracking-widest uppercase mb-6">
              Technical
            </h2>
            <motion.div
              variants={container}
              initial="hidden"
              animate="show"
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
            >
              {TECHNICAL_GROUPS.map((group) => (
                <GroupCard key={group.id} group={group} />
              ))}
            </motion.div>
          </motion.div>

          {/* General */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.15 }}
          >
            <h2 className="font-mono text-neon-magenta/90 text-sm tracking-widest uppercase mb-6">
              General
            </h2>
            <motion.div
              variants={container}
              initial="hidden"
              animate="show"
              className="grid sm:grid-cols-2 gap-4 sm:gap-5"
            >
              {GENERAL_GROUPS.map((group) => (
                <GroupCard key={group.id} group={group} />
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            className="mt-14 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <Link
              href="/#skills"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium bg-neon-cyan/20 text-neon-cyan border border-neon-cyan/50 hover:bg-neon-cyan/30 transition-all"
            >
              ← Back to home
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
