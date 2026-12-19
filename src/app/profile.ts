export const skills = ["Next.js", "TypeScript", "Node.js"] as const;

export const expertise = [
  ["Frontend & mobile", "React, Next.js, TypeScript, JavaScript, Redux Toolkit, Tailwind CSS, React Native, HTML, CSS"],
  ["Backend & APIs", "Node.js, Express, Python, FastAPI, Pydantic, REST APIs, NextAuth.js, JWT, RBAC, webhooks"],
  ["Data & caching", "MongoDB, MySQL, PostgreSQL, Redis, BullMQ, Firebase"],
  ["AI & LLM systems", "OpenAI, Gemini, Claude, LangChain, AI agents, RAG, embeddings, semantic search, tool calling, Zod, Qdrant, Pinecone, pgvector"],
  ["Delivery & integrations", "Docker, Git, GitHub Actions, CI/CD, Vercel, Railway, Razorpay, Shopify, end-to-end API validation"],
] as const;

export const experience = [
  {
    company: "Cogitix Tech Solutions Pvt. Ltd.",
    role: "Full-Stack & AI Engineer",
    period: "Sep 2024 – Present",
    description: "Build production B2B SaaS, including authentication, role-based access, dashboards, and search. Deliver LLM workflows for document analysis, candidate evaluation, and background verification, and automated text interviews. Build RAG pipelines with document chunking, nomic-embed-text embeddings, and Qdrant retrieval. Build CRM and service-management APIs and React Native tooling for car-wash operations. Integrate Shopify, Razorpay, Firebase, webhooks, and Redis, and maintain Vercel and Railway deployments while troubleshooting live issues and validating APIs end to end.",
  },
  {
    company: "Code4Coder",
    role: "Software Developer",
    period: "Nov 2023 – Apr 2024",
    description: "Built responsive Next.js applications and reusable React, TypeScript, and Tailwind components. Implemented authentication with NextAuth.js.",
  },
  {
    company: "Waybooker.com",
    role: "Full-Stack Developer · Contract",
    period: "Aug 2023 – Oct 2023",
    description: "Delivered frontend and backend features for a production Next.js application, including authentication, responsive interfaces, and API integrations.",
  },
  {
    company: "Letsryl",
    role: "Web Developer",
    period: "Dec 2021 – May 2022",
    description: "Implemented and maintained responsive application interfaces and supported delivery of client web projects.",
  },
] as const;

type Project = {
  name: string;
  kind: string;
  stack: string;
  description: string;
  link?: string;
};

export const projects: readonly Project[] = [
  {
    name: "Multi-Tenant Conversational AI & Workflow SaaS",
    kind: "Workflow automation",
    stack: "Next.js · TypeScript · MongoDB · React Flow · LangChain · Zod · OpenAI · BullMQ · Redis",
    description: "Designed isolated MongoDB tenant schemas, JWT roles for owners, admins, and agents, AES-256-GCM credential encryption, and Razorpay subscription gating. Built a visual workflow builder for WhatsApp Business flows, appointment booking, order dispatch, live-agent handoff, and external webhook nodes with SSRF protection. Developed a structured AI copilot with website ingestion and bring-your-own vector storage adapters for Pinecone, Qdrant, Supabase (pgvector), Weaviate, and MongoDB.",
  },
  {
    name: "Sinecure",
    kind: "AI recruitment",
    stack: "Next.js · Node.js · FastAPI · OpenAI · Gemini · Semantic search",
    description: "Built AI recruitment workflows for candidate discovery, job-requirement matching, structured scoring, and automated text interviews.",
  },
  {
    name: "FraudCheck.ai",
    kind: "Background verification",
    stack: "RAG · LLM integrations · REST APIs · Auth & RBAC",
    description: "Implemented a retrieval-augmented assistant grounded in company knowledge bases and integrated it with background verification workflows and role-based access.",
  },
  {
    name: "Commatechs.in",
    kind: "Digital marketplace",
    stack: "Full-stack · Auth · Razorpay",
    description: "Designed, built, and operate an independent multi-vendor digital marketplace serving approximately 4,000 monthly users, with seller listings, buyer transactions, authentication, and payments.",
    link: "https://commatechs.in/",
  },
];
