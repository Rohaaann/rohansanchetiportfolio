"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";

const BULLETS = [
  "Start with the decision, not the model.",
  "Explainability and trust are product requirements.",
  "Data quality and pipelines are part of the product.",
  "Ship for real users; iterate from feedback.",
];

export function PhilosophySection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="philosophy"
      ref={ref}
      className="relative py-24 sm:py-32 px-6 bg-void"
    >
      <div className="max-w-4xl mx-auto">
        <motion.header
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono text-neon-cyan/90 text-sm tracking-widest uppercase mb-4">
            Product thinking
          </p>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white">
            Principles I build by
          </h2>
          <p className="mt-4 text-slate-400 max-w-xl mx-auto">
            How I think about AI product management — turning data and AI into products people actually use.
          </p>
        </motion.header>

        <motion.ul
          className="space-y-4"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {BULLETS.map((text, i) => (
            <motion.li
              key={text}
              initial={{ opacity: 0, x: -16 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.1 * i }}
              className="flex items-start gap-4 rounded-xl border border-white/10 bg-white/[0.02] px-5 py-4 hover:border-neon-cyan/20 hover:bg-white/[0.04] transition-all group/item"
              whileHover={{ x: 4 }}
            >
              <motion.span
                className="font-mono text-neon-cyan/80 shrink-0 w-8 h-8 rounded-lg bg-neon-cyan/10 border border-neon-cyan/20 flex items-center justify-center text-sm"
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                0{i + 1}
              </motion.span>
              <span className="text-slate-300">{text}</span>
            </motion.li>
          ))}
        </motion.ul>

        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
        >
          <Link
            href="/about"
            className="inline-flex items-center gap-2 text-neon-cyan hover:underline text-sm font-medium"
          >
            Read more about my approach →
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
