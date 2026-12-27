export const PROFILE = {
  name: "Shaikh Anis",
  initials: "SA",
  headline: "System Engineer (Junior FDE) @ TCS",
  roles: [
    "System Engineer (Junior FDE) @ TCS",
    "Full Stack & Agentic AI Engineer",
    "RAG & LLM Systems Architect",
    "CCDP & CCDF Certified Developer",
  ],
  bio: "TCS System Engineer (Junior FDE) with Claude Certified Developer – Professional (CCDP) & Foundations (CCDF) credentials, based in Chennai. I engineer production web platforms and autonomous AI systems — combining clean full-stack architecture with LangGraph multi-agent orchestration, hybrid RAG pipelines, and fine-tuned speech models.",
  location: "Chennai, India",
  timezone: "IST (UTC+5:30)",
  degreeShort: "B.E. CSE · SKCT · 2026",
  availability: "TCS System Engineer (Junior FDE) · CCDP & CCDF Certified",
  email: "shaikhaniscoder07@gmail.com",
  phone: "+91 7548899769",
  phoneHref: "tel:+917548899769",
  github: "https://github.com/Shaikhanis7",
  linkedin: "https://www.linkedin.com/in/shaikh-anis-s/",
  leetcode: "https://leetcode.com/u/Shaikh_the_coder/",
  gfg: "https://www.geeksforgeeks.org/profile/shaikhanibqym?tab=activity",
  huggingface: "https://huggingface.co/ShaikhAnis007",
};

export const METRICS = [
  { value: "500+", label: "DSA Problems Solved", detail: "LeetCode & GeeksforGeeks" },
  { value: "47.1%", label: "WER Reduction", detail: "Whisper Medium Hindi STT" },
  { value: "8.6", label: "B.E. CSE CGPA", detail: "SKCT · Class of 2026" },
  { value: "3+", label: "Production AI Apps", detail: "Shipped at Genworx.ai & solo" },
];

export const SOCIAL_LINKS = [
  {
    id: "github",
    label: "GitHub",
    handle: "@Shaikhanis7",
    href: "https://github.com/Shaikhanis7",
    accent: "#f8fafc",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "shaikh-anis-s",
    href: "https://www.linkedin.com/in/shaikh-anis-s/",
    accent: "#38bdf8",
  },
  {
    id: "huggingface",
    label: "HuggingFace",
    handle: "ShaikhAnis007",
    href: "https://huggingface.co/ShaikhAnis007",
    accent: "#fbbf24",
  },
  {
    id: "leetcode",
    label: "LeetCode",
    handle: "Shaikh_the_coder",
    href: "https://leetcode.com/u/Shaikh_the_coder/",
    accent: "#fb923c",
  },
  {
    id: "gfg",
    label: "GeeksforGeeks",
    handle: "shaikhanibqym",
    href: "https://www.geeksforgeeks.org/profile/shaikhanibqym?tab=activity",
    accent: "#34d399",
  },
];

export const PROJECTS = [
  {
    id: "intellihire",
    title: "IntelliHire",
    subtitle: "Agentic AI Recruitment Platform",
    category: "Agentic AI",
    badge: "Flagship System",
    featured: true,
    accent: "#3b82f6",
    summary:
      "End-to-end autonomous talent sourcing engine powered by a 6-pass agentic pipeline. Searches candidates across sources, runs hybrid vector + LLM scoring, and synthesizes ranked, recruiter-ready shortlists.",
    highlights: [
      "6-pass autonomous sourcing & evaluation pipeline",
      "Hybrid Gemini vector embeddings + Groq LLM re-ranking",
      "Distributed async execution with Celery, Redis & PostgreSQL on AWS",
    ],
    pipeline: ["Query Parse", "Source Crawl", "Embed", "Vector Match", "LLM Score", "Ranked Brief"],
    architecture: [
      { layer: "INGESTION", stage: "JD & Query Synthesis", detail: "FastAPI parses role specs into structured search & scoring rubrics." },
      { layer: "ASYNC QUEUE", stage: "Celery + Redis Sourcing", detail: "Distributed workers autonomously discover and normalize candidate profiles." },
      { layer: "HYBRID RAG", stage: "Gemini Embeddings + Postgres", detail: "Combines semantic vector similarity with strict relational skill filters." },
      { layer: "REASONING", stage: "Groq LLM Evaluation", detail: "Generates transparent fit scores and recruiter-ready ranked shortlists." },
    ],
    stack: [
      "React",
      "FastAPI",
      "PostgreSQL",
      "Celery",
      "Redis",
      "AWS",
      "Groq LLM",
      "Gemini Embeddings",
    ],
    links: [
      { label: "Source Code", href: "https://github.com/Shaikhanis7/IntelliHire", primary: true },
    ],
  },
  {
    id: "mindfulai",
    title: "MindfulAI",
    subtitle: "Agentic RAG Mental Health Assistant",
    category: "Agentic AI",
    badge: "Multi-Agent RAG",
    featured: false,
    accent: "#22d3ee",
    summary:
      "Full-stack AI mental wellness platform combining LangGraph agentic RAG chat, real-time crisis detection & emergency alerts, DeepFace facial emotion analysis, 12-language IndicTrans2 translation, voice I/O, and longitudinal mood tracking.",
    highlights: [
      "Stateful LangGraph workflows with ChromaDB semantic memory",
      "Real-time crisis detection with automated emergency alerts",
      "Multimodal input: DeepFace emotion detection + 12-language voice/text",
    ],
    architecture: [
      { layer: "MULTIMODAL", stage: "Voice, Text & DeepFace", detail: "Captures user message, facial emotion cues, and 12-language IndicTrans2 I/O." },
      { layer: "ORCHESTRATION", stage: "LangGraph Agent Router", detail: "Routes between supportive RAG chat, mood logging, and crisis escalation." },
      { layer: "MEMORY", stage: "ChromaDB Vector Store", detail: "Retrieves verified mental-wellness context and longitudinal session history." },
      { layer: "SAFETY", stage: "Crisis Alert Guardrail", detail: "Detects high-risk signals in real time and triggers emergency outreach." },
    ],
    stack: [
      "LangGraph",
      "LangChain",
      "FastAPI",
      "React",
      "ChromaDB",
      "Groq LLM",
      "IndicTrans2",
      "DeepFace",
    ],
    links: [
      { label: "Source Code", href: "https://github.com/Shaikhanis7/final_sem_project", primary: true },
    ],
  },
  {
    id: "hindi-stt",
    title: "Hindi STT — Whisper Medium",
    subtitle: "Domain Fine-Tuned Speech Recognition",
    category: "ML / NLP",
    badge: "WER ↓ 47.1%",
    featured: false,
    accent: "#a78bfa",
    summary:
      "Fine-tuned OpenAI Whisper Medium on the AI4Bharat Kathbath Hindi speech corpus using Seq2SeqTrainer. Cut Word Error Rate nearly in half (0.41 → 0.22) and reduced Character Error Rate by 69.4%. Weights published publicly on HuggingFace Hub.",
    highlights: [
      "47.1% WER reduction (0.41 baseline → 0.22 fine-tuned)",
      "69.4% CER reduction on held-out Hindi evaluation split",
      "Open-weights checkpoint published on HuggingFace Hub",
    ],
    benchmarks: [
      { label: "Word Error Rate (WER)", before: "0.41", after: "0.22", delta: "-47.1%", pct: 53 },
      { label: "Character Error Rate (CER)", before: "Baseline", after: "Fine-tuned", delta: "-69.4%", pct: 31 },
    ],
    architecture: [
      { layer: "DATASET", stage: "AI4Bharat Kathbath Hindi", detail: "Audio resampling (16kHz), log-Mel spectrogram extraction, and Devanagari normalization." },
      { layer: "TRAINING", stage: "Whisper Medium Seq2Seq", detail: "Fine-tuned with PyTorch + HuggingFace Seq2SeqTrainer on GPU." },
      { layer: "EVALUATION", stage: "WER & CER Benchmarks", detail: "Cut WER from 0.41 to 0.22 (-47.1%) and reduced CER by 69.4%." },
      { layer: "DEPLOYMENT", stage: "HuggingFace Hub Weights", detail: "Published open checkpoint with reproducible Colab training notebook." },
    ],
    stack: [
      "Python",
      "Whisper Medium",
      "PyTorch",
      "HuggingFace",
      "Seq2SeqTrainer",
      "Kathbath",
      "Transformers",
    ],
    links: [
      {
        label: "HuggingFace Model",
        href: "https://huggingface.co/ShaikhAnis007/whisper-medium-hindi",
        primary: true,
      },
      {
        label: "Training Notebook",
        href: "https://colab.research.google.com/drive/1fHOK2ymEmDiWI4_XShxcZKnP3OjySqLg?usp=sharing",
        primary: false,
      },
    ],
  },
  {
    id: "freelancer-app",
    title: "Freelancer Web Platform",
    subtitle: "Enterprise Full Stack Marketplace",
    category: "Full Stack",
    badge: "Spring Boot + React",
    featured: false,
    accent: "#34d399",
    summary:
      "Secure full-stack freelance marketplace featuring stateless JWT authentication, role-based access control (RBAC) via Spring Security, modular REST APIs, and relational persistence backed by JPA/Hibernate and MySQL.",
    highlights: [
      "Stateless JWT authentication & granular RBAC with Spring Security",
      "Clean layered REST architecture with Spring Boot & JPA/Hibernate",
      "Responsive React client engineered for fast state transitions",
    ],
    architecture: [
      { layer: "CLIENT", stage: "React SPA Interface", detail: "Role-aware dashboards for clients and freelancers with protected routes." },
      { layer: "SECURITY", stage: "JWT + Spring Security RBAC", detail: "Stateless token validation and fine-grained endpoint authorization." },
      { layer: "API LAYER", stage: "Spring Boot REST Controllers", detail: "Modular service-repository architecture handling bids, jobs, and profiles." },
      { layer: "PERSISTENCE", stage: "JPA / Hibernate + MySQL", detail: "Normalized relational schema with transactional integrity." },
    ],
    stack: ["React", "Spring Boot", "MySQL", "JWT", "Spring Security", "JPA / Hibernate"],
    links: [
      { label: "View on GitHub", href: "https://github.com/Shaikhanis7", primary: true },
    ],
  },
];

export const EXPERIENCE = [
  {
    role: "System Engineer (Junior FDE)",
    company: "Tata Consultancy Services (TCS)",
    type: "Full-Time",
    current: true,
    location: "Chennai, India",
    period: "Present",
    monogram: "TCS",
    bullets: [
      "Engineering enterprise-grade full-stack applications and AI-enabled software solutions as a Junior Forward Deployed Engineer (FDE) in Chennai.",
      "Delivering modular frontend and backend services with strong focus on system reliability, security, and maintainable production code.",
      "Applying Claude Certified Developer – Professional (CCDP) & Foundations (CCDF) practices alongside modern cloud, containerization, and agentic AI architecture patterns.",
    ],
    stack: ["Java", "Python", "React", "FastAPI", "Spring Boot", "PostgreSQL", "Docker", "Agentic AI"],
  },
  {
    role: "Agentic AI Full Stack Developer Trainee",
    company: "Genworx.ai",
    type: "Internship",
    current: false,
    location: "Chennai, India",
    period: "Aug 2025 – Feb 2026",
    monogram: "GW",
    bullets: [
      "Developed 3+ full-stack applications using React, Angular, and FastAPI, elevating modular architecture, component reusability, and delivery velocity.",
      "Designed and implemented Agentic AI workflows with LangChain and LangGraph enabling dynamic decision-making, tool orchestration, and adaptive execution.",
      "Built production RAG pipelines integrating PostgreSQL and vector databases for semantic search, contextual retrieval, and higher recommendation relevance.",
      "Containerized services with Docker and explored Kubernetes orchestration concepts including deployments, services, and horizontal scaling strategies.",
    ],
    stack: ["React", "Angular", "FastAPI", "LangChain", "LangGraph", "RAG", "Docker", "PostgreSQL"],
  },
];

export const EDUCATION = [
  {
    degree: "B.E. Computer Science & Engineering",
    institution: "Sri Krishna College of Technology (SKCT)",
    period: "2022 – 2026",
    metric: "8.6 CGPA",
    highlight: "NPTEL Student Topper · Focus on Distributed Systems & Applied AI",
  },
  {
    degree: "Higher Secondary Education",
    institution: "St. Antony's Matric Hr Sec School",
    period: "Completed 2022",
    metric: "Class 12: 91% · Class 10: 90%",
    highlight: "Strong foundation in Mathematics & Computer Science",
  },
];

export const SKILL_GROUPS = [
  {
    category: "AI & Agentic Systems",
    code: "01",
    accent: "#22d3ee",
    items: [
      "LangGraph",
      "LangChain",
      "AI Agents",
      "RAG Pipelines",
      "PyTorch",
      "Transformers",
      "Whisper",
      "HuggingFace",
      "Fine-Tuning",
    ],
  },
  {
    category: "Languages",
    code: "02",
    accent: "#3b82f6",
    items: ["Python", "TypeScript", "JavaScript", "Java", "C++"],
  },
  {
    category: "Backend Engineering",
    code: "03",
    accent: "#a78bfa",
    items: ["FastAPI", "Spring Boot", "REST APIs", "Celery", "Spring Security", "JWT / RBAC"],
  },
  {
    category: "Frontend Engineering",
    code: "04",
    accent: "#38bdf8",
    items: ["React", "Angular", "HTML5", "CSS3", "Framer Motion"],
  },
  {
    category: "Data & Vector Stores",
    code: "05",
    accent: "#34d399",
    items: ["PostgreSQL", "MySQL", "MongoDB", "ChromaDB", "Redis"],
  },
  {
    category: "Cloud & DevOps",
    code: "06",
    accent: "#fbbf24",
    items: ["Docker", "Kubernetes", "AWS", "GCP", "CI/CD"],
  },
];

export const CREDLY_BADGES = [
  {
    id: "0749cd17-09ae-4043-9e00-e5bfc13866db",
    code: "CCDP",
    level: "Professional",
    title: "Claude Certified Developer — Professional",
    issuer: "Credly Verified Credential",
    summary: "Advanced production architecture, agentic workflows, tool use, and evaluation with Claude.",
    verifyUrl: "https://www.credly.com/badges/0749cd17-09ae-4043-9e00-e5bfc13866db/public_url",
    accent: "#3b82f6",
  },
  {
    id: "31dcf7a4-9ea0-4af3-af2b-691ef8d08ed9",
    code: "CCDF",
    level: "Foundations",
    title: "Claude Certified Developer — Foundations",
    issuer: "Credly Verified Credential",
    summary: "Core Claude API engineering, prompt architecture, structured outputs, and applied LLM patterns.",
    verifyUrl: "https://www.credly.com/badges/31dcf7a4-9ea0-4af3-af2b-691ef8d08ed9/public_url",
    accent: "#34d399",
  },
];

export const CERTIFICATIONS = [
  {
    title: "Whisper Medium Hindi STT",
    issuer: "Published Model · HuggingFace Hub",
    accent: "#fbbf24",
    url: "https://huggingface.co/ShaikhAnis007/whisper-medium-hindi",
    cta: "View Model",
  },
  {
    title: "NPTEL Student Topper",
    issuer: "Sri Krishna College of Technology",
    accent: "#3b82f6",
  },
  {
    title: "Google Data Analytics",
    issuer: "Coursera Certified",
    accent: "#22d3ee",
  },
  {
    title: "Advanced React",
    issuer: "Coursera Certified",
    accent: "#a78bfa",
  },
  {
    title: "Programming in Java",
    issuer: "NPTEL Certified",
    accent: "#38bdf8",
  },
];

export const NAV_ITEMS = [
  { id: "home", label: "Overview" },
  { id: "projects", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Stack" },
  { id: "contact", label: "Contact" },
];
