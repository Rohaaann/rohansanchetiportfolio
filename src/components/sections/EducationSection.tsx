"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const EDUCATION = [
  {
    level: "Post Graduation",
    year: "2025",
    degree: "Post Graduation Diploma in Data Science and Artificial Intelligence (PGDDSAI)",
    institution: "College of Engineering Pune (COEP)",
    location: "Pune",
    aggregate: "8.6 C.G.P.A",
    highlight: true,
  },
  {
    level: "Graduation",
    year: "2024",
    degree: "Bachelor of Technology in Computer Science (B.Tech CSE)",
    institution: "Vishwakarma University",
    location: "Pune",
    aggregate: "8.0 C.G.P.A",
    highlight: true,
  },
  {
    level: "Higher Secondary",
    year: "2020",
    degree: "12th",
    institution: "Arihant College of Arts, Commerce and Science",
    location: "Maharashtra",
    aggregate: "65.38%",
    highlight: false,
  },
  {
    level: "Secondary",
    year: "2018",
    degree: "10th",
    institution: "Sinhgad City School",
    location: "CBSE Board, Maharashtra",
    aggregate: "77.4%",
    highlight: false,
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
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

export function EducationSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="education"
      ref={ref}
      className="relative py-24 sm:py-32 px-6 bg-void border-t border-white/5"
    >
      <div className="max-w-3xl mx-auto">
        <motion.header
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono text-neon-cyan/90 text-sm tracking-widest uppercase mb-4">
            Education
          </p>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white">
            Academic details
          </h2>
          <p className="mt-4 text-slate-400 max-w-lg mx-auto">
            Schooling, graduation, and post graduation with aggregates.
          </p>
        </motion.header>

        <motion.div
          variants={container}
          initial="hidden"
          animate={isInView ? "show" : "hidden"}
          className="space-y-4"
        >
          {EDUCATION.map((edu) => (
            <motion.article
              key={edu.level + edu.year}
              variants={item}
              className={`rounded-2xl border p-5 sm:p-6 backdrop-blur-sm transition-all ${
                edu.highlight
                  ? "border-neon-cyan/25 bg-neon-cyan/5 hover:border-neon-cyan/40"
                  : "border-white/10 bg-white/[0.02] hover:border-white/20"
              }`}
              whileHover={{ x: 4 }}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-neon-cyan/80 text-xs uppercase tracking-wider mb-1">
                    {edu.level} · {edu.year}
                  </p>
                  <h3 className="text-lg font-semibold text-white font-display">
                    {edu.degree}
                  </h3>
                  <p className="text-slate-400 text-sm mt-1">
                    {edu.institution}
                    {edu.location && `, ${edu.location}`}
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  <span
                    className={`inline-block px-3 py-1 rounded-lg font-mono text-sm font-medium ${
                      edu.highlight
                        ? "bg-neon-cyan/20 text-neon-cyan border border-neon-cyan/30"
                        : "bg-white/10 text-slate-300 border border-white/10"
                    }`}
                  >
                    {edu.aggregate}
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
