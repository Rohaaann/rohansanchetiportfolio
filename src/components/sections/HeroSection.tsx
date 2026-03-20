"use client";

import { motion } from "framer-motion";
import { useMemo, useState, useEffect } from "react";
import Image from "next/image";

const HEADLINE_WORDS = [
  "Building",
  "AI",
  "products",
  "that",
  "turn",
  "data",
  "into",
  "decisions",
];

const SUBTEXT = "Pursuing career as AI Product Manager | Data Analyst · Cloud · PGDDSAI (COEP)";

const ORB_COLORS = [
  "rgba(0, 245, 255, 0.4)",
  "rgba(59, 130, 246, 0.3)",
  "rgba(255, 0, 170, 0.25)",
];

function TypingHeadline() {
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    if (visibleCount >= HEADLINE_WORDS.length) return;
    const t = setTimeout(() => setVisibleCount((c) => c + 1), 180);
    return () => clearTimeout(t);
  }, [visibleCount]);

  return (
    <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold tracking-tight text-white max-w-4xl mx-auto leading-[1.1]">
      {HEADLINE_WORDS.map((word, i) => (
        <motion.span
          key={word}
          initial={{ opacity: 0, y: 20 }}
          animate={{
            opacity: visibleCount > i ? 1 : 0,
            y: visibleCount > i ? 0 : 20,
          }}
          transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="inline-block mr-[0.25em]"
        >
          {word === "AI" ? (
            <span className="bg-gradient-to-r from-neon-cyan to-neon-magenta bg-clip-text text-transparent">
              {word}
            </span>
          ) : (
            word
          )}
        </motion.span>
      ))}
      {visibleCount >= HEADLINE_WORDS.length && (
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="inline-block w-0.5 h-[0.9em] bg-neon-cyan ml-0.5 align-middle animate-pulse"
          aria-hidden
        />
      )}
    </h1>
  );
}

function FloatingOrbs() {
  const orbs = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => ({
        id: i,
        size: 80 + Math.random() * 120,
        x: Math.random() * 100 - 10,
        y: Math.random() * 100 - 10,
        color: ORB_COLORS[i % ORB_COLORS.length],
        delay: Math.random() * 2,
        duration: 4 + Math.random() * 4,
      })),
    []
  );

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {orbs.map((orb) => (
        <motion.div
          key={orb.id}
          className="absolute rounded-full blur-3xl"
          style={{
            width: orb.size,
            height: orb.size,
            left: `${orb.x}%`,
            top: `${orb.y}%`,
            background: orb.color,
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: orb.duration,
            delay: orb.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

function GridOverlay() {
  return (
    <div
      className="absolute inset-0 opacity-[0.03] pointer-events-none"
      style={{
        backgroundImage: `
          linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)
        `,
        backgroundSize: "60px 60px",
      }}
    />
  );
}

function CTAButton({
  children,
  href,
  variant = "primary",
}: {
  children: React.ReactNode;
  href: string;
  variant?: "primary" | "secondary" | "ghost";
}) {
  const base =
    "inline-flex items-center justify-center px-6 py-3 rounded-lg font-medium transition-all duration-300";
  const variants = {
    primary:
      "bg-neon-cyan/20 text-neon-cyan border border-neon-cyan/50 hover:bg-neon-cyan/30 hover:shadow-neon-cyan hover:border-neon-cyan",
    secondary:
      "bg-white/5 text-slate-300 border border-white/10 hover:bg-white/10 hover:border-neon-magenta/50 hover:text-neon-magenta",
    ghost:
      "text-slate-400 hover:text-neon-cyan border border-transparent hover:border-neon-cyan/30",
  };

  return (
    <motion.a
      href={href}
      className={`${base} ${variants[variant]}`}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
    >
      {children}
    </motion.a>
  );
}

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-20 pb-32 bg-void overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 bg-hero-mesh" />
      <div className="absolute inset-0 opacity-[0.12]">
        <Image src="/Images/bg.jpg" alt="" fill className="object-cover" sizes="100vw" priority />
      </div>
      <FloatingOrbs />
      <GridOverlay />

      <motion.div
        className="relative z-10 w-full max-w-5xl mx-auto text-center rounded-3xl p-8 sm:p-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        style={{
          boxShadow: "0 0 0 1px rgba(255,255,255,0.06), 0 0 60px rgba(0,245,255,0.08)",
        }}
      >
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <p className="font-mono text-neon-cyan/90 text-sm sm:text-base tracking-widest uppercase mb-4">
            Pursuing career as AI Product Manager
          </p>
          <div className="mb-4">
            <TypingHeadline />
          </div>
        </motion.div>

        <motion.p
          className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.6 }}
        >
          {SUBTEXT}
        </motion.p>

        <motion.div
          className="flex flex-wrap gap-4 justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.8 }}
        >
          <CTAButton href="#projects" variant="primary">
            View My Work
          </CTAButton>
          <CTAButton href="#philosophy" variant="secondary">
            Product Thinking
          </CTAButton>
          <CTAButton href="#contact" variant="ghost">
            Contact
          </CTAButton>
        </motion.div>
      </motion.div>

      {/* Floating nodes / AI visual hint */}
      <motion.div
        className="absolute bottom-24 left-1/2 -translate-x-1/2 flex gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
      >
        {[0, 1, 2, 3, 4].map((i) => (
          <motion.div
            key={i}
            className="w-2 h-2 rounded-full bg-neon-cyan/60"
            animate={{ y: [0, -8, 0], opacity: [0.6, 1, 0.6] }}
            transition={{
              duration: 2,
              delay: i * 0.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </motion.div>

      <motion.a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-500 hover:text-neon-cyan transition-colors"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        aria-label="Scroll to about"
      >
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="block text-2xl"
        >
          ↓
        </motion.span>
      </motion.a>
    </section>
  );
}
