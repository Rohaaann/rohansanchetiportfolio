/**
 * Shared skills data: bifurcated as Technical and General.
 * Used on home (tags) and /skills page (detailed groups).
 */

export const ONE_LINE =
  "AI Product Manager skilled in translating complex business problems into scalable AI-driven products using data, machine learning, and cloud platforms.";

/** Technical skill tags for home page */
export const TECHNICAL_TAGS = [
  "PRDs",
  "Feature scoping",
  "NLP",
  "Computer Vision",
  "Recommendation systems",
  "scikit-learn",
  "TensorFlow",
  "OpenCV",
  "Sentiment analysis",
  "Churn prediction",
  "Power BI",
  "Tableau",
  "Excel",
  "SQL",
  "Python",
  "pandas",
  "EDA",
  "Dashboards",
  "KPIs",
  "Azure",
  "AWS",
  "IAM",
  "SOC",
];

/** General skill tags for home page */
export const GENERAL_TAGS = [
  "Prioritization",
  "Stakeholder communication",
  "Product lifecycle",
  "Responsible AI",
  "Agile",
  "Cross-functional",
  "Ownership",
  "Startups",
  "Competitive analysis",
  "Problem-solving",
  "Communication",
  "Leadership",
];

/** Technical skill groups (detailed) for /skills page */
export const TECHNICAL_GROUPS = [
  {
    id: "applied-ai",
    title: "Applied AI & ML",
    icon: "▣",
    items: [
      "AI solution design (NLP, Computer Vision, Recommendation Systems)",
      "Model selection by use case; ML pipelines (data → features → model → evaluation)",
      "Feature engineering, evaluation (precision, recall, F1); interpreting outputs for product",
      "Responsible AI (bias, explainability, trust)",
      "Hands-on: NLP (Sentiment, Fake News), CV (Fake Image, OpenCV), Recommendations, Churn Prediction",
      "Technical: Python, scikit-learn, TensorFlow/Keras, OpenCV, SQL, MySQL",
    ],
  },
  {
    id: "data-analytics",
    title: "Data & Analytics",
    icon: "◈",
    items: [
      "Data-driven product decision-making; KPI definition and tracking",
      "Dashboard design for business users; insight storytelling with visualizations",
      "Exploratory Data Analysis (EDA); trend and behavioral insights",
      "Tools: Power BI, Tableau, Advanced Excel, SQL, Python (pandas, NumPy)",
    ],
  },
  {
    id: "cloud-security",
    title: "Cloud & Security Awareness",
    icon: "◉",
    items: [
      "Cloud-based AI product deployment; Azure & AWS fundamentals",
      "VMs, storage, cloud services; IAM and cloud security awareness",
      "Scalability and availability for enterprise AI products",
      "SOC workflows, endpoint security (SentinelOne); data security and access control",
      "Product thinking around trust, risk, compliance; secure AI for B2B",
    ],
  },
];

/** General skill groups (detailed) for /skills page */
export const GENERAL_GROUPS = [
  {
    id: "product-strategy",
    title: "Product & Strategy",
    icon: "◇",
    items: [
      "Product requirement analysis (PRDs, feature scoping, success metrics)",
      "Translating business problems into AI-driven product solutions",
      "User-centric and outcome-driven product design",
      "Feature prioritization using data and business impact",
      "Stakeholder communication and expectation management",
      "Product lifecycle: ideation → build → measure → iterate",
    ],
  },
  {
    id: "leadership",
    title: "Leadership & Collaboration",
    icon: "◎",
    items: [
      "Cross-functional collaboration (engineering, analytics, business)",
      "Agile exposure; clear communication with technical & non-technical stakeholders",
      "Ownership mindset; leadership through execution (hackathons, startups, projects)",
      "Startup experience (e-commerce, sports-tech); competitive analysis and market research",
      "Analytical thinking, strategic problem-solving, decision-making under uncertainty",
    ],
  },
];
