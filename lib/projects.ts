export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  slug: string;
  title: string;
  outcome: string;
  description: string;
  problem: string;
  objectives: string[];
  whatIBuilt: string;
  contribution: string;
  architecture?: string;
  features?: string[];
  metrics?: ProjectMetric[];
  results: string[];
  whatILearned: string;
  stack: string[];
  status: string;
  timeline: string;
  role: string;
  recognition?: string;
  isTeamProject?: boolean;
  images: string[];
  imageDescriptions?: string[];
  screenshotLayout?: "dashboard" | "landscape";
  /** Optional YouTube/Vimeo demo URLs — shown on the project detail page. */
  videos?: string[];
  /** Optional GitHub repo URL — only set when verified. */
  github?: string;
  /** Optional live demo URL — only set when verified. */
  liveUrl?: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    slug: "blinkit-sales-analysis",
    title: "BlinkIT Sales Analysis Dashboard",
    outcome: "7,060 records · ~1.20M total sales · Power BI dashboard",
    description:
      "Analyzed grocery retail sales data using SQL, Excel, and Power BI to evaluate sales performance, customer preferences, and product trends.",
    problem:
      "Raw retail sales datasets contain thousands of line items across products, ratings, and transactions. Without structured cleaning, aggregation, and visual KPIs, it is difficult to evaluate overall sales performance, understand item movement, or spot customer preferences quickly.",
    objectives: [
      "Clean and transform the raw grocery retail dataset for reliable analysis.",
      "Write SQL queries and aggregations in MySQL to compute core business metrics.",
      "Develop clear KPIs covering total sales, average sales, item volume, and customer ratings.",
      "Design an interactive Power BI dashboard to explore trends and surface actionable insights.",
    ],
    whatIBuilt:
      "Performed end-to-end data cleaning and transformation across 7,060 retail records using Excel and MySQL. Wrote structured SQL queries and aggregations to validate totals, averages, item counts, and rating distributions across outlet types, product categories, and locations.\n\nConnected the cleaned dataset to Power BI to build an interactive sales analysis dashboard highlighting KPI cards, sales trends, and top-performing categories and outlet types so stakeholders can inspect performance without manually querying spreadsheets.",
    contribution:
      "Individual Data Analytics project — handled data cleaning, SQL querying, KPI definition, dashboard layout, and insight documentation.",
    architecture:
      "Raw dataset → Excel data cleaning & preprocessing → MySQL storage, SQL queries & aggregations → Power BI data model & interactive KPI dashboard.",
    features: [
      "Structured data cleaning and transformation pipeline.",
      "SQL-backed KPI calculations and metric verification.",
      "Interactive Power BI dashboard for exploring sales performance.",
      "Clear summary of product trends and customer preferences.",
    ],
    metrics: [
      { label: "Records Analyzed", value: "7,060" },
      { label: "Total Sales", value: "~1.20M" },
      { label: "Average Sales", value: "~140.99" },
      { label: "Total Items", value: "8,523" },
      { label: "Average Rating", value: "3.92" },
    ],
    results: [
      "Processed and structured 7,060 grocery retail records for consistent reporting.",
      "Measured approximately 1.20M in total sales and approximately 140.99 in average sales.",
      "Tracked 8,523 total items with an average customer rating of 3.92.",
      "Delivered an interactive Power BI dashboard consolidating sales and rating views in one place.",
    ],
    whatILearned:
      "Ensuring metric consistency between Excel preprocessing, MySQL aggregations, and Power BI visuals required verifying data types, handling formatting quirks, and cross-checking every KPI before finalizing the dashboard.\n\nTranslating raw SQL outputs into concise visual stories taught me that a useful dashboard prioritizes the few metrics that answer business questions immediately.",
    stack: ["MySQL", "Excel", "Power BI", "SQL"],
    github: "https://github.com/viveksuryawanshi491",
    status: "Completed Analytics Project",
    timeline: "2026",
    role: "Data Analyst",
    images: ["/imgs/blinkit/1.jpg"],
    imageDescriptions: [
      "BlinkIT Sales Analysis Dashboard showing total sales, average sales, item count, average rating, outlet trends, fat content, item types, outlet size, and location tiers",
    ],
    screenshotLayout: "landscape",
    featured: true,
  },
  {
    slug: "campus-ai",
    title: "CampusAI — AI-Powered Student Learning Platform",
    outcome: "VAP 2025 Winner · AI-powered exam preparation platform",
    description:
      "An AI-powered student learning platform built to help university students prepare for examinations through structured study workflows and multi-provider AI tools.",
    problem:
      "University students often juggle scattered past question papers, lengthy notes, unresolved doubts, and last-minute exam schedules across multiple apps. I wanted to bring focused exam preparation tools together in one clean platform built specifically around student workflows.",
    objectives: [
      "Centralize past-year question (PYQ) exploration and smart note review in one web app.",
      "Integrate AI-assisted doubt solving, study strategy planning, and conversational help.",
      "Support focused revision with a study tracker and dedicated Emergency Mode.",
      "Keep authentication and platform data structured cleanly with Firebase.",
    ],
    whatIBuilt:
      "Built CampusAI as a React web application backed by Firebase, integrating the OpenAI API, Gemini API, and Groq API with automatic fallback for reliable AI-powered academic assistance. Also applied Python, Pandas, NumPy, SQL, and Power BI for data processing, analysis, and visualization.\n\nThe platform organizes exam preparation for Mumbai University engineering students into focused modules — including PYQ Explorer, Smart Notes, Doubt Solver, Study Strategy, Study Tracker, Emergency Mode, and a Floating AI Chat accessible throughout the study session.",
    contribution:
      "Core builder and developer — worked on the platform experience, frontend workflows, Firebase integration, and AI API-powered study features that helped earn recognition as VAP 2025 Winner.",
    architecture:
      "React frontend with modular study views → Firebase for backend services & persistence → Multi-provider AI layer integrating OpenAI API, Gemini API, and Groq API for doubt solving, strategy generation, and floating chat assistance.",
    features: [
      "PYQ Explorer for browsing and practicing past-year questions.",
      "Smart Notes to organize and review key exam concepts.",
      "Doubt Solver for guided AI explanations.",
      "Study Strategy generator tailored to exam preparation.",
      "Study Tracker to keep progress organized.",
      "Emergency Mode for high-priority, last-minute revision.",
      "Floating AI Chat for contextual help without leaving the current page.",
    ],
    results: [
      "Recognized as VAP 2025 Winner.",
      "Combined seven focused student study tools inside a single React + Firebase platform.",
      "Integrated OpenAI API, Gemini API, and Groq API for AI-assisted learning flows.",
    ],
    whatILearned:
      "Building an AI-powered education tool highlighted the importance of designing clear workflows around the models — features like Emergency Mode and structured PYQ views matter just as much as the AI responses themselves.\n\nManaging multiple AI providers reinforced the need for clean API handling, careful prompt design, and keeping all API credentials strictly out of public repositories.",
    stack: ["React", "Firebase", "OpenAI API", "Gemini API", "Groq API"],
    github: "https://github.com/viveksuryawanshi491",
    status: "VAP 2025 Winner",
    timeline: "2025",
    role: "Developer",
    recognition: "VAP 2025 Winner",
    images: ["/imgs/campusai/1.jpg"],
    imageDescriptions: [
      "CampusAI student learning platform showcase featuring PYQ Explorer, Smart Notes, Doubt Solver, Study Strategy, Study Tracker, Emergency Mode, and Floating AI Chat",
    ],
    screenshotLayout: "dashboard",
    featured: true,
  },
  {
    slug: "civicflow-ai",
    title: "CivicFlow AI — Civic Issue Reporting Concept",
    outcome: "SIH 2026 · Team project concept",
    description:
      "An AI-powered civic issue reporting concept designed to help identify and report urban infrastructure problems including potholes, garbage, drainage issues, and streetlight problems.",
    problem:
      "Local civic issues such as potholes, overflowing garbage, blocked drainage, and non-functioning streetlights often go unreported or take too long to reach the right authority because reporting lacks a clear, structured flow.",
    objectives: [
      "Define a streamlined concept for identifying and reporting everyday civic infrastructure issues.",
      "Cover key problem categories: potholes, garbage, drainage issues, and streetlight problems.",
      "Frame a practical Smart India Hackathon (SIH 2026) team proposal focused on usability and clarity.",
    ],
    whatIBuilt:
      "Developed CivicFlow AI as a collaborative team project concept for Smart India Hackathon (SIH 2026), mapping out how citizens could report and categorize common civic issues — specifically potholes, garbage accumulation, drainage problems, and streetlight outages.\n\nThis portfolio entry intentionally presents CivicFlow AI accurately as a concept-stage team project without claiming unimplemented features or unverified production technologies.",
    contribution:
      "Team project contributor for SIH 2026 — collaborated on problem framing, issue categorization across core civic problem areas, and structuring the concept presentation. (Update this section with specific module ownership once finalized.)",
    features: [
      "Problem scope covering pothole reporting.",
      "Problem scope covering garbage and sanitation issues.",
      "Problem scope covering drainage problems.",
      "Problem scope covering streetlight outages.",
      "Designed as a collaborative SIH 2026 team concept.",
    ],
    results: [
      "Structured a focused SIH 2026 concept targeting four high-impact civic issue categories.",
      "Presented transparently as an active team project concept with no fabricated implementation claims.",
    ],
    whatILearned:
      "Scoping a civic-tech idea inside a team taught me to keep the problem statement concrete and grounded in real citizen needs before jumping into technology choices.\n\nDocumenting what is still a concept versus what is already shipped is equally important for building credible technical work.",
    stack: ["SIH 2026", "Team Concept", "Civic Tech", "Problem Framing"],
    status: "Concept · Team Project",
    timeline: "2026",
    role: "Team Contributor",
    isTeamProject: true,
    recognition: "SIH 2026 Team Project",
    images: ["/imgs/civicflow/1.jpg"],
    imageDescriptions: [
      "CivicFlow AI smart civic reporting concept visual highlighting potholes, garbage, and streetlight detection workflow",
    ],
    screenshotLayout: "dashboard",
    featured: false,
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
