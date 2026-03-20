"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";

export type Project = {
  id: string;
  title: string;
  tagline: string;
  tags: string[];
  problem: string;
  approach: string;
  productThinking: string;
  outcome: string;
};

// Projects as per resume only
const PROJECTS: Project[] = [
  {
    id: "rocket",
    title: "Rocket Animation using C Graphics",
    tagline: "A rocket launching using core concept of C",
    tags: ["C", "Graphics"],
    problem: "Demonstrating graphics and animation using core C concepts.",
    approach: "Implemented a rocket launch animation using C Graphics — modeling motion, rendering, and frame updates with fundamental C programming.",
    productThinking: "Educational project showing how animation can be built from first principles in C.",
    outcome: "Working rocket launch animation showcasing C graphics capabilities.",
  },
  {
    id: "sentiment",
    title: "Sentiment Analysis of Social Media Comments",
    tagline: "From text to actionable insight",
    tags: ["Python", "NLP", "TextBlob"],
    problem: "Analyzing sentiment from social media for insights and decision-making.",
    approach: "Utilized Python and NLP libraries (TextBlob) to analyze sentiment on Twitter and YouTube comments using public APIs; implemented data cleaning, preprocessing, and visualization.",
    productThinking: "Structured sentiment output for product and support decisions from raw social text.",
    outcome: "Clear sentiment views and visualizations from Twitter and YouTube data.",
  },
  {
    id: "fake-news",
    title: "Fake News Detection System",
    tagline: "ML-based credibility signals",
    tags: ["Python", "scikit-learn", "TF-IDF"],
    problem: "Misinformation spreads fast; platforms need signals to prioritize what to verify.",
    approach: "Developed a machine learning model using Python (scikit-learn, TF-IDF) to classify news articles as real or fake; trained on datasets like LIAR and incorporated feature engineering techniques.",
    productThinking: "Decision-support: confidence scores and explainable reasons for editorial or moderation workflows.",
    outcome: "Classifier that helps prioritize content for fact-checking and review.",
  },
  {
    id: "fake-image",
    title: "Fake Image Detection",
    tagline: "Deep learning for synthetic media",
    tags: ["OpenCV", "TensorFlow", "Keras", "CNN"],
    problem: "Detecting AI-generated or manipulated images at scale.",
    approach: "Leveraged computer vision libraries (OpenCV, TensorFlow/Keras) to detect and classify AI-generated images using GAN-detection models and deep learning architectures like CNN.",
    productThinking: "Triage layer for human review with interpretable cues for moderators.",
    outcome: "Model to flag suspicious images for verification and review.",
  },
  {
    id: "dashboards",
    title: "Marketing and Sales Dashboards",
    tagline: "Decisions from a single pane",
    tags: ["Power BI", "Tableau", "Analytics"],
    problem: "Leaders need one place to see pipeline, campaigns, and ROI.",
    approach: "Designed and deployed interactive dashboards using Power BI and Tableau to visualize real-time marketing and sales metrics.",
    productThinking: "Single source of truth for leadership with clear KPIs and drill-downs.",
    outcome: "Dashboards used for planning and campaign reviews.",
  },
  {
    id: "music-rec",
    title: "Music Recommendation System",
    tagline: "Personalization at scale",
    tags: ["Python", "pandas", "NumPy", "scikit-learn"],
    problem: "Users need better discovery and personalized suggestions.",
    approach: "Implemented a collaborative filtering recommendation system using Python (pandas, NumPy, scikit-learn) to provide personalized music suggestions based on user behavior and preferences.",
    productThinking: "Balance accuracy with discovery and retention metrics.",
    outcome: "Personalized music recommendations from user behavior.",
  },
  {
    id: "churn",
    title: "Churn Prediction Using R Studio",
    tagline: "Proactive retention",
    tags: ["R", "randomForest", "ggplot2"],
    problem: "Identifying at-risk customers early for retention actions.",
    approach: "Analyzed customer datasets, applied statistical methods, and built predictive models using R (randomForest); visualized churn insights with ggplot2.",
    productThinking: "Connect model output to retention playbooks and segments.",
    outcome: "Churn risk scores and visualizations to drive retention campaigns.",
  },
  {
    id: "rock-paper",
    title: "AI-driven Rock Paper Scissors",
    tagline: "Computer vision in real time",
    tags: ["Python", "OpenCV", "Computer Vision"],
    problem: "A tangible demo of AI and computer vision in the real world.",
    approach: "An AI-driven project with core concepts of Python and OpenCV to recognize hand poses (rock, paper, scissors) from camera input in real time.",
    productThinking: "Demo product with instant feedback and clear AI decision explanation.",
    outcome: "Real-time hand recognition and game logic for demos.",
  },
  {
    id: "startups",
    title: "Start-up Experience",
    tagline: "E-commerce & sports tech",
    tags: ["E-commerce", "Product", "Start-up"],
    problem: "Real-world product and operations in early-stage ventures.",
    approach: "Was part of two start-ups: TRYANDTRIES — an e-commerce website for footwear; OFFSIDE.IN — an application for hosting Hotfut cricket tournaments.",
    productThinking: "Ship quickly, prioritize features, align product with business and users.",
    outcome: "Hands-on experience across two start-ups; 1st Runner-up at JITO Innovision Start-up 2.0.",
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.15 },
  },
};

const cardItem = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

function ProjectCard({
  project,
  isExpanded,
  onExpand,
  onCollapse,
}: {
  project: Project;
  isExpanded: boolean;
  onExpand: () => void;
  onCollapse: () => void;
}) {
  return (
    <motion.article
      layout
      variants={cardItem}
      className="group relative rounded-2xl border border-white/10 bg-white/[0.02] overflow-hidden backdrop-blur-sm transition-colors hover:border-neon-cyan/25"
      onMouseEnter={onExpand}
      onMouseLeave={onCollapse}
      onFocus={onExpand}
      onBlur={onCollapse}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* Shine sweep on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none overflow-hidden rounded-2xl">
        <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-neon-cyan/10 to-transparent w-1/2 skew-x-12" />
      </div>
      <div className="p-6 sm:p-7 relative">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-xs text-neon-cyan/80 border border-neon-cyan/30 rounded px-2 py-0.5"
            >
              {tag}
            </span>
          ))}
        </div>
        <h3 className="text-xl font-display font-semibold text-white mb-1">
          {project.title}
        </h3>
        <p className="text-sm text-slate-500 mb-4">{project.tagline}</p>

        <p
            className={`text-slate-400 text-sm leading-relaxed ${isExpanded ? "" : "line-clamp-2"}`}
          >
            {project.problem}
          </p>

        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="overflow-hidden"
            >
              <div className="pt-4 mt-4 border-t border-white/10 space-y-3 text-sm text-slate-400">
                <div>
                  <span className="text-neon-cyan/90 font-mono text-xs uppercase tracking-wider">
                    Approach
                  </span>
                  <p className="mt-1">{project.approach}</p>
                </div>
                <div>
                  <span className="text-neon-cyan/90 font-mono text-xs uppercase tracking-wider">
                    Product thinking
                  </span>
                  <p className="mt-1">{project.productThinking}</p>
                </div>
                <div>
                  <span className="text-neon-green/90 font-mono text-xs uppercase tracking-wider">
                    Outcome
                  </span>
                  <p className="mt-1">{project.outcome}</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon-cyan/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon-cyan/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
    </motion.article>
  );
}

function ProjectDetailModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-void-deep/95 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
    >
      <motion.div
        className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl border border-white/10 bg-void shadow-glass p-8"
        initial={{ scale: 0.96, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.96, opacity: 0 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-6 right-6 text-slate-500 hover:text-white transition-colors p-1"
          aria-label="Close"
        >
          ✕
        </button>
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-xs text-neon-cyan/80 border border-neon-cyan/30 rounded px-2 py-0.5"
            >
              {tag}
            </span>
          ))}
        </div>
        <h2 id="modal-title" className="text-2xl font-display font-bold text-white mb-2">
          {project.title}
        </h2>
        <p className="text-slate-500 mb-6">{project.tagline}</p>

        <div className="space-y-6 text-slate-300">
          <section>
            <h3 className="font-mono text-neon-cyan/90 text-xs uppercase tracking-wider mb-2">
              Problem
            </h3>
            <p className="leading-relaxed">{project.problem}</p>
          </section>
          <section>
            <h3 className="font-mono text-neon-cyan/90 text-xs uppercase tracking-wider mb-2">
              AI / Data approach
            </h3>
            <p className="leading-relaxed">{project.approach}</p>
          </section>
          <section>
            <h3 className="font-mono text-neon-cyan/90 text-xs uppercase tracking-wider mb-2">
              Product thinking
            </h3>
            <p className="leading-relaxed">{project.productThinking}</p>
          </section>
          <section>
            <h3 className="font-mono text-neon-green/90 text-xs uppercase tracking-wider mb-2">
              Outcome / Impact
            </h3>
            <p className="leading-relaxed">{project.outcome}</p>
          </section>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function ProjectsSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [modalProject, setModalProject] = useState<Project | null>(null);

  return (
    <>
      <section
        id="projects"
        ref={ref}
        className="relative py-24 sm:py-32 px-6 bg-void"
      >
        <div className="max-w-6xl mx-auto">
          <motion.header
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <p className="font-mono text-neon-cyan/90 text-sm tracking-widest uppercase mb-4">
              Product & AI Projects
            </p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white">
              Built as products, not experiments
            </h2>
            <p className="mt-4 text-slate-400 max-w-xl mx-auto">
              Each project is framed by problem, approach, product thinking, and
              outcome — the way real AI products are shipped.
            </p>
          </motion.header>

          <motion.div
            variants={container}
            initial="hidden"
            animate={isInView ? "show" : "hidden"}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
          >
            {PROJECTS.map((project) => (
              <div key={project.id} className="min-w-0">
                <ProjectCard
                  project={project}
                  isExpanded={expandedId === project.id}
                  onExpand={() => setExpandedId(project.id)}
                  onCollapse={() => setExpandedId(null)}
                />
                <motion.button
                  type="button"
                  className="mt-3 w-full text-center text-sm text-slate-500 hover:text-neon-cyan transition-colors py-2"
                  onClick={() => setModalProject(project)}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                >
                  View full case →
                </motion.button>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <AnimatePresence mode="wait">
        {modalProject && (
          <ProjectDetailModal
            key={modalProject.id}
            project={modalProject}
            onClose={() => setModalProject(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
