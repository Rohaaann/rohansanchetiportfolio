"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

const STORY_BLOCKS = [
  {
    title: "IBN Technologies — From intern to cloud & product",
    body: "I joined IBN Technologies as a Data Analytics intern (March 2024) and was later taken on as a Cloud Engineer with hands-on experience on Windows Server, Azure, and AWS. I also had the opportunity to interact with clients for support and other deliverables. Later I moved into the development team, where we rewrote an existing application into a modern tech stack: ReactJS, Django, Python, and MySQL — which gave me solid full-stack development experience.",
    icon: "◇",
  },
  {
    title: "AI & bookkeeping product — SRS to market",
    body: "I was then taken on the AI bookkeeping software project, where I learned the full product lifecycle — from SRS (Software Requirements Specification) to taking the product to market. The project covered compliance, security, AI, RPA, design, and other technical aspects, giving me a end-to-end product and engineering perspective.",
    icon: "▣",
  },
  {
    title: "AI Analyst intern at iV serve",
    body: "Before IBN, I was an AI Analyst intern at iV serve technologies, Bangalore (Aug–Dec 2023). I worked on product assortment and consumer solutions, competitive and tool analysis, and business process improvement. I gathered and analyzed data for decision-making, created reports and presentations for stakeholders, and collaborated with marketing, sales, and product teams.",
    icon: "◈",
  },
];

const EDUCATION = [
  { level: "Post Graduation", year: "2025", degree: "Post Graduation Diploma in Data Science and Artificial Intelligence (PGDDSAI)", institution: "College of Engineering Pune (COEP)", location: "Pune", aggregate: "8.6 C.G.P.A" },
  { level: "Graduation", year: "2024", degree: "Bachelor of Technology in Computer Science (B.Tech CSE)", institution: "Vishwakarma University", location: "Pune", aggregate: "8.0 C.G.P.A" },
  { level: "Higher Secondary", year: "2020", degree: "12th", institution: "Arihant College of Arts, Commerce and Science", location: "Maharashtra", aggregate: "65.38%" },
  { level: "Secondary", year: "2018", degree: "10th", institution: "Sinhgad City School", location: "CBSE Board, Maharashtra", aggregate: "77.4%" },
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

export default function AboutPage() {
  return (
    <main className="min-h-screen pt-20">
      <section className="relative py-24 sm:py-32 px-6 bg-void">
        <div className="max-w-4xl mx-auto">
          <motion.header
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden border-2 border-neon-cyan/30 mx-auto mb-6"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Image
                src="/Images/rohan.png"
                alt="Rohan Sancheti"
                fill
                className="object-cover"
                sizes="128px"
              />
            </motion.div>
            <p className="font-mono text-neon-cyan/90 text-sm tracking-widest uppercase mb-4">
              About
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white">
              Rohan Mahendra Sancheti
            </h1>
            <p className="mt-6 text-slate-400 max-w-xl mx-auto leading-relaxed">
              Pursuing a career as an AI Product Manager. Background: Data Analytics → Cloud Engineer (Azure, AWS) → Development (React, Django, Python) → AI product (SRS to market). Focused on turning data into decisions.
            </p>
          </motion.header>

          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="grid gap-6 sm:gap-8"
          >
            {STORY_BLOCKS.map((block) => (
              <motion.article
                key={block.title}
                variants={item}
                className="group relative rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8 backdrop-blur-sm hover:border-neon-cyan/30 hover:bg-white/[0.04] transition-all duration-300"
              >
                <div className="absolute top-6 right-6 font-mono text-neon-cyan/50 text-xl opacity-0 group-hover:opacity-100 transition-opacity">
                  {block.icon}
                </div>
                <h2 className="text-xl font-semibold text-white mb-3 font-display">
                  {block.title}
                </h2>
                <p className="text-slate-400 leading-relaxed">{block.body}</p>
                <div className="absolute bottom-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-neon-cyan/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.article>
            ))}
          </motion.div>

          <motion.section
            className="mt-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <h2 className="text-2xl font-display font-bold text-white mb-6 text-center">
              Education
            </h2>
            <p className="font-mono text-neon-cyan/90 text-xs tracking-widest uppercase mb-6 text-center">
              Schooling · Graduation · Post Graduation
            </p>
            <div className="space-y-4">
              {EDUCATION.map((edu) => (
                <article
                  key={edu.level + edu.year}
                  className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6 hover:border-neon-cyan/20 transition-colors"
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
                    <span className="shrink-0 px-3 py-1 rounded-lg font-mono text-sm bg-white/10 text-slate-300 border border-white/10">
                      {edu.aggregate}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </motion.section>

          <motion.div
            className="mt-16 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <p className="text-slate-500 text-sm max-w-md mx-auto mb-8">
              Core skills: Python, R, SQL, Power BI, Tableau, Azure, React, Django, MySQL. Certifications: Prompt Engineering for Generative AI, Advanced Linux Kernel, 9+ LinkedIn certificates.
            </p>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium bg-neon-cyan/20 text-neon-cyan border border-neon-cyan/50 hover:bg-neon-cyan/30 hover:shadow-neon-cyan transition-all"
            >
              View my projects →
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
