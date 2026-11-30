export const profile = {
  name: "Azima Islam Fariha",
  title: "AI Engineer & Data Scientist",
  location: "Berlin, Germany",
  email: "fariha9292@gmail.com",
  phone: "+49 177 5996004",
  github: "https://github.com/azima-fariha",
  githubUsername: "azima-fariha",
  linkedin: "https://www.linkedin.com/in/azima-fariha/",
  summary:
    "AI Engineer with a 3+ year foundation in machine learning and predictive modeling, now focused on applied LLM and agentic systems. Since late 2025, self-directed study and hands-on delivery of a production-style agentic RAG platform built on LangChain, LangGraph, MCP, Kafka, Qdrant, FastAPI, and Docker. Combines a strong ML/data foundation with practical, demonstrated experience designing, building, and deploying LLM-agent systems.",
  resumeFile: "/Azima-Islam-Fariha-CV.pdf",
};

export const skillGroups = [
  {
    label: "AI & LLM",
    skills: ["LLMs", "LangChain", "LangGraph", "RAG", "Prompt Engineering", "MCP", "Agentic Workflows"],
  },
  {
    label: "Core ML",
    skills: ["TensorFlow", "Keras", "Predictive Modeling", "Marketing Mix Modeling", "Image Processing"],
  },
  {
    label: "Backend",
    skills: ["Python", "FastAPI", "Pydantic", "REST APIs", "Microservices"],
  },
  {
    label: "Databases",
    skills: ["MySQL", "MongoDB", "Qdrant"],
  },
  {
    label: "Cloud & DevOps",
    skills: ["GCP", "Vertex AI", "BigQuery", "GA4", "Docker", "GitHub"],
  },
  {
    label: "BI & Analytics",
    skills: ["Google Looker Studio", "Microsoft Power BI"],
  },
  {
    label: "Strategy & Leadership",
    skills: ["Stakeholder Management", "Workshop Facilitation", "Jira", "Asana", "Confluence"],
  },
] as const;

export type ExperienceEntry = {
  role: string;
  org: string;
  location: string;
  period: string;
  bullets: string[];
  current?: boolean;
};

export const experience: ExperienceEntry[] = [
  {
    role: "AI Engineer (Self-Directed)",
    org: "Independent",
    location: "Berlin, Germany",
    period: "Oct 2025 – Present",
    current: true,
    bullets: [
      "Following a layoff in Oct 2025, undertook an intensive self-directed transition from marketing data science into applied LLM/agentic engineering, prioritizing hands-on system-building over passive coursework.",
      "Designed and built the Agentic Recipe Discovery Platform end-to-end — architecture, implementation, and deployment — to develop practical depth in LangChain, LangGraph, MCP, vector search, and event-driven microservices.",
    ],
  },
  {
    role: "Data Scientist & Analyst",
    org: "Trakken GmbH",
    location: "Berlin, Germany",
    period: "Feb 2024 – Oct 2025",
    bullets: [
      "Analyzed GA4 data via BigQuery to resolve data anomalies and surface trends for enterprise clients on Google's Marketing Platform.",
      "Built Marketing Mix Models (MMM) using Google Meridian on Vertex AI for data-driven budget allocation and campaign optimization.",
      "Developed customer propensity and lifetime value (CLV) models to improve personalization and retention targeting.",
      "Led client workshops and mentored new team members on GMP tooling and workflows.",
    ],
  },
  {
    role: "AI & Knowledge Engineer",
    org: "MVI PROPLANT Nord",
    location: "Berlin, Germany",
    period: "Apr 2022 – Sep 2023",
    bullets: [
      "Built an automated image-based Quality Check system for SAC cable defect detection — prototyped, annotated and augmented training data (LabelImg), and shipped a multi-label TensorFlow/Keras classifier.",
      "Validated model reliability and interpretability per defect type using Grad-CAM before deployment sign-off.",
      "Tracked delivery and collaborated cross-functionally via Jira, Confluence, and BitBucket.",
    ],
  },
  {
    role: "Intern & Master's Thesis Student in AI",
    org: "Munich RE",
    location: "Munich, Germany",
    period: "Oct 2020 – Oct 2021",
    bullets: [
      "Built a model evaluating image augmentation techniques for classification robustness (Master's thesis) and implemented NLP pipelines for text analysis, in an Agile environment using Azure DevOps for CI/CD.",
      "Queried and transformed data via SQL and built interactive Power BI dashboards to present findings to stakeholders.",
    ],
  },
  {
    role: "Intern & Working Student — Test Automation Specialist",
    org: "Hugo Boss AG",
    location: "Metzingen, Germany",
    period: "Mar 2019 – Aug 2020",
    bullets: [
      "Automated and documented SAP end-to-end test scenarios for B2C order and logistics processes, delivering results reporting and proactive issue flagging to stakeholders.",
    ],
  },
];

export const education = [
  {
    degree: "M.Sc. in Data & Knowledge Engineering",
    org: "Otto-von-Guericke University, Magdeburg, Germany",
    period: "04/2018 – 10/2021",
  },
  {
    degree: "B.Sc. Computer Science & Engineering",
    org: "BRAC University, Bangladesh",
    period: "05/2013 – 08/2017",
  },
];

export const certifications = [
  { group: "Google & Data Science", items: ["Google Meridian Certification", "Instant BQML Certification"] },
  { group: "Agile & Project Management", items: ["Professional Scrum Product Owner", "Professional Scrum Master"] },
];

export const languages = [
  { name: "Bengali", level: "Native" },
  { name: "English", level: "Fluent" },
  { name: "German", level: "Good (B2)" },
];
