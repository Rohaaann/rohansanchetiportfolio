"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { SocialLinks } from "@/components/SocialIcons";

export function ContactSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="contact"
      ref={ref}
      className="relative py-24 sm:py-32 px-6 bg-void border-t border-white/5"
    >
      <div className="max-w-2xl mx-auto text-center">
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono text-neon-cyan/90 text-sm tracking-widest uppercase mb-4">
            Contact
          </p>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white">
            Let&apos;s work together
          </h2>
          <p className="mt-4 text-slate-400">
            AI product ideas, data challenges, or opportunities — I&apos;m here for it.
          </p>
        </motion.header>

        <motion.div
          className="mt-10 flex flex-wrap gap-4 justify-center items-center"
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-6 py-3 rounded-lg font-medium bg-neon-cyan/20 text-neon-cyan border border-neon-cyan/50 hover:bg-neon-cyan/30 hover:shadow-neon-cyan transition-all"
          >
            Get in touch
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center justify-center px-6 py-3 rounded-lg font-medium bg-white/5 text-slate-300 border border-white/10 hover:bg-white/10 hover:border-neon-magenta/30 hover:text-neon-magenta transition-all"
          >
            View projects
          </Link>
        </motion.div>
        <motion.div
          className="mt-8 flex justify-center"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.35 }}
        >
          <SocialLinks
            variant="icons-only"
            showEmail={false}
            showPhone={false}
          />
        </motion.div>
      </div>
    </section>
  );
}
