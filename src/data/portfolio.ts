type WebUrl = `https://${string}`;
type AssetPath = `/${string}`;

export interface Project {
  id: string;
  title: string;
  year: number;
  summary: string;
  stack: readonly string[];
  status?: string;
  source?: WebUrl;
  live?: WebUrl;
}

export interface LedgerEntry {
  id: string;
  title: string;
  organization: string;
  dateLabel: string;
  dateTime?: string;
  bullets: readonly string[];
}

export interface PortfolioData {
  name: string;
  initials: string;
  breadcrumb: string;
  footerStatus: string;
  contactNote: string;
  copyrightYear: number;
  siteUrl: WebUrl;
  description: string;
  role: string;
  bio: string;
  availability: string;
  contact: {
    github: WebUrl;
    linkedin?: WebUrl;
    email: string;
    resume: AssetPath;
  };
  projects: readonly Project[];
  skills: readonly { label: string; items: readonly string[] }[];
  experience: readonly LedgerEntry[];
  education: readonly LedgerEntry[];
}

export const portfolioData: PortfolioData = {
  name: "Anwesh Patro",
  initials: "AP",
  breadcrumb: "~/anwesh",
  footerStatus: "System online",
  contactNote: "For internships, engineering roles, and project collaborations.",
  copyrightYear: 2026,
  siteUrl: "https://anwesh-patro-portfolio.lithealder8.chatgpt.site",
  description: "Anwesh Patro builds tools for AI agent debugging, computer vision, and information retrieval.",
  role: "Software development · Systems & applied AI",
  bio: "I study Information Technology at VIT and build tools for debugging agents, inspecting images, and searching complex documents. I care about making failures reproducible and technical results easy to understand.",
  availability: "SWE & AI internships · B.Tech. IT ’28",
  contact: {
    github: "https://github.com/anwesh2006",
    linkedin: "https://www.linkedin.com/in/anwesh-patro-8ab569247",
    email: "anweshpatro9@gmail.com",
    resume: "/anwesh-patro-resume.pdf",
  },
  projects: [
    {
      id: "tracefork",
      title: "TraceFork",
      year: 2026,
      summary: "A debugger for LangGraph agents that replays failed runs from checkpoints and exports pytest regressions. It matched the expected corrections in 117 of 117 injected failures on a synthetic benchmark.",
      stack: ["Python", "LangGraph", "FastAPI", "NetworkX", "SQLite"],
      source: "https://github.com/anwesh2006/TraceFork",
    },
    {
      id: "image-forensics",
      title: "AI Image Forensics",
      year: 2026,
      summary: "A ConvNeXt-Tiny classifier with Grad-CAM and frequency views for inspecting predictions. It reached 98.48% accuracy on the CIFAKE test set.",
      stack: ["PyTorch", "ConvNeXt-Tiny", "Streamlit", "Grad-CAM"],
      source: "https://github.com/anwesh2006/ai-image-forensics",
    },
    {
      id: "rulebook",
      status: "Prototype",
      title: "Legal Rulebook Chatbot",
      year: 2026,
      summary: "A retrieval-augmented chatbot for finding relevant clauses in a legal rulebook. Semantic search retrieves candidates, and reranking prioritizes passages against the question.",
      stack: ["RAG", "Semantic search", "Reranking"],
    },
    {
      id: "blink",
      status: "In progress",
      title: "BLINK",
      year: 2026,
      summary: "A desktop reflex game prototype for coding-agent wait times. A shared event format tracks agent sessions so the game can pause when an agent needs input and resume during the next wait.",
      stack: ["Tauri", "WebSocket", "Desktop IPC"],
    },
  ],
  skills: [
    { label: "Languages", items: ["Python"] },
    { label: "AI & ML", items: ["PyTorch", "ConvNeXt-Tiny", "RAG", "Semantic search", "Reranking", "Grad-CAM"] },
    { label: "Frameworks & Web", items: ["FastAPI", "LangGraph", "Streamlit"] },
    { label: "Desktop & networking", items: ["Tauri", "WebSocket", "Desktop IPC"] },
    { label: "Developer tooling", items: ["pytest", "SQLite", "NetworkX"] },
  ],
  experience: [
    {
      id: "incident-response",
      title: "Cyber-incident mitigation · Team project",
      organization: "Vellore Institute of Technology",
      dateLabel: "2026",
      dateTime: "2026",
      bullets: [
        "Worked in a three-person team on a defensive incident-response prototype that combines network inventory and intrusion alerts.",
        "The team report recorded 157 passing tests and a completed benchmark suite.",
      ],
    },
  ],
  education: [
    {
      id: "vit",
      title: "B.Tech. in Information Technology",
      organization: "VIT Vellore · Vellore, India",
      dateLabel: "Expected Apr 2028",
      dateTime: "2028-04",
      bullets: ["8.7 / 10 CGPA.", "Coursework includes Operating Systems, Theory of Computation, and Object-Oriented Analysis and Design."],
    },
  ],
};
