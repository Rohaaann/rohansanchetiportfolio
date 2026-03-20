"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { CERTIFICATIONS } from "@/data/certifications";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

export function CertificationsSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="certifications"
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
          <p className="font-mono text-neon-magenta/90 text-sm tracking-widest uppercase mb-4">
            Certifications
          </p>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white">
            Credentials & continuous learning
          </h2>
          <p className="mt-4 text-slate-400 max-w-lg mx-auto">
            Industry and platform certifications in cloud, security, data, and business analysis.
          </p>
        </motion.header>

        <motion.div
          variants={container}
          initial="hidden"
          animate={isInView ? "show" : "hidden"}
          className="space-y-3"
        >
          {CERTIFICATIONS.map((cert) => (
            <motion.article
              key={cert.name}
              variants={item}
              className="rounded-xl border border-white/10 bg-white/[0.02] px-5 py-4 backdrop-blur-sm hover:border-neon-magenta/25 hover:bg-white/[0.04] transition-all flex flex-wrap items-center justify-between gap-2"
              whileHover={{ x: 4 }}
            >
              <span className="text-slate-200 font-medium">{cert.name}</span>
              {cert.issuer && (
                <span className="font-mono text-xs text-slate-500 uppercase tracking-wider shrink-0">
                  {cert.issuer}
                </span>
              )}
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
