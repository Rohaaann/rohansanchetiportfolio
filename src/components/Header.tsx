"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { LinkedInIcon, GitHubIcon } from "@/components/SocialIcons";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/#education", label: "Education" },
  { href: "/#certifications", label: "Certifications" },
  { href: "/skills", label: "Skills" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 right-0 z-40 border-b border-white/5 bg-void/80 backdrop-blur-xl">
      <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link
          href="/"
          className="font-display font-semibold text-white hover:text-neon-cyan transition-colors"
        >
          Rohan Sancheti
        </Link>
        <ul className="flex items-center gap-1 sm:gap-2">
          {NAV_LINKS.map(({ href, label }) => {
            const isHashLink = href.startsWith("/#");
            const isActive = !isHashLink && (pathname === href || (href !== "/" && pathname.startsWith(href)));
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={`relative px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive ? "text-neon-cyan" : "text-slate-400 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-lg bg-neon-cyan/10 border border-neon-cyan/30"
                      transition={{ type: "spring", damping: 25, stiffness: 300 }}
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                </Link>
              </li>
            );
          })}
          <li className="flex items-center gap-1 ml-2 pl-2 border-l border-white/10">
            <a
              href="https://linkedin.com/in/rohan-sancheti-816b2920b"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-slate-400 hover:text-neon-cyan hover:bg-white/5 transition-colors"
              aria-label="LinkedIn profile"
            >
              <LinkedInIcon className="w-5 h-5" />
            </a>
            <a
              href="https://github.com/Rohaaann"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-slate-400 hover:text-neon-cyan hover:bg-white/5 transition-colors"
              aria-label="GitHub profile"
            >
              <GitHubIcon className="w-5 h-5" />
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
