"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const STORY_BLOCKS = [
  {
    title: "IBN Technologies — From intern to cloud & product",
    body: "I joined IBN Technologies as a Data Analytics intern (March 2024) and was later taken on as a Cloud Engineer with hands-on experience on Windows Server, Azure, and AWS. I also had the opportunity to interact with clients for support and other deliverables. Later I moved into the development team, where we rewrote an existing application into a modern tech stack: ReactJS, Django, Python, and MySQL — which gave me solid full-stack development experience.",
    icon: "◇",
  },
  {
    title: "AI & bookkeeping product — SRS to market",
    body: "I was then taken on the AI bookkeeping software project, where I learned the full product lifecycle — from SRS (Software Requirements Specification) to taking the product to market. The project covered compliance, security, AI, RPA, design, and other technical aspects, giving me an end-to-end product and engineering perspective.",
    icon: "▣",
  },
  {
    title: "AI Analyst intern at iV serve",
    body: "Before IBN, I was an AI Analyst intern at iV serve technologies, Bangalore (Aug–Dec 2023). I worked on product assortment and consumer solutions, competitive and tool analysis, and business process improvement. I gathered and analyzed data for decision-making, created reports and presentations for stakeholders, and collaborated with marketing, sales, and product teams.",
    icon: "◈",
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

function StoryCard({
  title,
  body,
  icon,
  index,
}: (typeof STORY_BLOCKS)[0] & { index: number }) {
  return (
    <motion.article
      variants={item}
      className="group relative rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8 backdrop-blur-sm hover:border-neon-cyan/30 hover:bg-white/[0.04] transition-all duration-300"
      whileHover={{ y: -2 }}
    >
      <div className="absolute top-6 right-6 font-mono text-neon-cyan/50 text-xl opacity-0 group-hover:opacity-100 transition-opacity">
        {icon}
      </div>
      <h3 className="text-xl font-semibold text-white mb-3 font-display">
        {title}
      </h3>
      <p className="text-slate-400 leading-relaxed">{body}</p>
      <div className="absolute bottom-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-neon-cyan/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
    </motion.article>
  );
}

export function AboutSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="about"
      ref={ref}
      className="relative py-24 sm:py-32 px-6 bg-void"
    >
      <div className="max-w-4xl mx-auto">
        <motion.header
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono text-neon-cyan/90 text-sm tracking-widest uppercase mb-4">
            About
          </p>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white">
            About me
          </h2>
          <p className="mt-4 text-slate-400 max-w-xl mx-auto">
            Pursuing a career as an AI Product Manager. Background: Data Analytics → Cloud Engineer (Azure, AWS) → Development (React, Django, Python) → AI product (SRS to market). Focused on turning data into decisions.
          </p>
        </motion.header>

        <motion.div
          variants={container}
          initial="hidden"
          animate={isInView ? "show" : "hidden"}
          className="grid gap-6 sm:gap-8"
        >
          {STORY_BLOCKS.map((block, index) => (
            <StoryCard key={block.title} {...block} index={index} />
          ))}
        </motion.div>

      </div>
    </section>
  );
}
