import type { Project } from "@/types/portfolio";

export const projects: Project[] = [
  {
    slug: "skintelli",
    title: "Skintelli",
    subtitle: "AI-powered skin image analysis",
    repository: "https://github.com/Muskan-zehra12/Skintelli",
    categories: ["AI", "Full Stack"],
    featured: true,
    status: "Educational project",
    summary:
      "A computer-vision project focused on skin image analysis with AI-assisted classification, explainability-oriented heatmaps, authentication, and user history.",
    responsibleNote:
      "Skintelli is an educational software project and is not a replacement for professional medical diagnosis.",
    problem:
      "Skin concerns are visual, sensitive, and difficult to triage without structured image workflows. The project explores how AI-assisted interfaces can organize skin images, predictions, and explainability output responsibly.",
    solution:
      "Skintelli combines image-processing workflows, AI model integration, user accounts, and history tracking so a user can upload an image, review analysis output, and revisit prior scans.",
    contribution:
      "Designed and implemented production-style application flows across the AI analysis experience, authentication-aware user journeys, and supporting interface structure.",
    features: [
      "Skin image upload and analysis flow",
      "Computer vision and image-processing pipeline",
      "Heatmap or explainability-oriented output",
      "Authentication and scan history",
      "Python-centered AI implementation",
    ],
    architecture: [
      "Client interface for image submission and result review",
      "AI/image-processing layer for analysis",
      "User persistence for authenticated history",
      "Responsible messaging around educational use",
    ],
    challenges: [
      "Presenting AI output without implying clinical certainty",
      "Keeping image workflows understandable for non-technical users",
      "Balancing explainability visuals with clear limitations",
    ],
    decisions: [
      "Use explicit medical-disclaimer copy throughout the case study",
      "Prioritize traceable scan history over unsupported accuracy claims",
      "Keep project claims limited to repository-verifiable capabilities",
    ],
    result:
      "A portfolio-ready AI case study demonstrating applied computer vision, image workflows, and responsible AI product thinking.",
    technologies: ["Python", "Computer Vision", "OpenCV", "Machine Learning", "Image Processing", "Grad-CAM", "Authentication"],
    artwork: "neural",
  },
  {
    slug: "aptlyai",
    title: "AptlyAI",
    subtitle: "AI appointment-booking chatbot",
    repository: "https://github.com/Muskan-zehra12/aptlyai-chatbot",
    categories: ["AI", "Full Stack", "Web"],
    featured: true,
    status: "Completed",
    summary:
      "An appointment-booking chatbot with a React frontend, FastAPI backend, SQLite persistence, lead capture, CRM-style dashboard, SMTP confirmations, and Google Calendar integration.",
    problem:
      "Service teams need appointment intake that captures qualified leads, books time slots, and keeps operators informed without forcing every interaction into a manual back-and-forth.",
    solution:
      "AptlyAI provides a conversational booking flow backed by FastAPI, database-backed appointment management, confirmation email handling, and an operator dashboard.",
    contribution:
      "Built the full-stack architecture across chatbot UI, API routes, persistence models, appointment workflows, and integration-ready service boundaries.",
    features: [
      "React chatbot frontend",
      "FastAPI backend",
      "SQLite and SQLAlchemy data layer",
      "Lead capture and CRM-style dashboard",
      "Appointment management",
      "SMTP confirmation workflow",
      "Google Calendar integration",
      "OpenAI-ready architecture",
    ],
    architecture: [
      "React client for conversational intake",
      "FastAPI service for validation and booking workflows",
      "SQLite database via SQLAlchemy",
      "Email and calendar integration layer",
      "Dashboard views for leads and appointments",
    ],
    challenges: [
      "Keeping the chatbot flow useful while collecting structured appointment data",
      "Coordinating state across frontend, backend, email, and calendar steps",
      "Designing the app so OpenAI integration can be added without rewriting core workflows",
    ],
    decisions: [
      "Use FastAPI for typed, maintainable backend endpoints",
      "Use SQLite for a simple local data store suitable for a demo and prototype",
      "Keep integrations isolated so missing credentials do not break core app logic",
    ],
    result:
      "A full-stack AI automation project that demonstrates chatbot UX, backend API design, lead management, and integration-oriented architecture.",
    technologies: ["React", "FastAPI", "Python", "SQLite", "SQLAlchemy", "SMTP", "Google Calendar API", "OpenAI-ready"],
    artwork: "chatbot",
  },
  {
    slug: "task-management-system",
    title: "Real-Time Task Management System",
    subtitle: "SignalR-powered collaborative task app",
    repository: "https://github.com/Muskan-zehra12/Task-Management-System-",
    categories: ["Full Stack", "Java/.NET", "Web"],
    featured: true,
    status: "Completed",
    summary:
      "A full-stack task management system using ASP.NET Core, React, TypeScript, SignalR, and Entity Framework for real-time task updates.",
    problem:
      "Task boards become stale when multiple users update work at the same time. The project explores real-time synchronization for operational task workflows.",
    solution:
      "The app uses SignalR to broadcast task changes through an ASP.NET Core backend while React and TypeScript provide a responsive management interface.",
    contribution:
      "Implemented a full-stack architecture covering backend APIs, real-time updates, typed frontend flows, and database-backed task persistence.",
    features: [
      "Real-time task updates with SignalR",
      "React and TypeScript frontend",
      "ASP.NET Core backend",
      "Entity Framework persistence",
      "Task workflow management",
    ],
    architecture: [
      "React client for task board interactions",
      "ASP.NET Core API for task operations",
      "SignalR hub for real-time update delivery",
      "Entity Framework data-access layer",
    ],
    challenges: [
      "Keeping UI state consistent with real-time server events",
      "Separating API responsibilities from SignalR event flow",
      "Maintaining type clarity across frontend task states",
    ],
    decisions: [
      "Use SignalR for real-time transport because it fits the .NET stack",
      "Use TypeScript to keep frontend task models explicit",
      "Keep persistence behind Entity Framework for maintainable backend data access",
    ],
    result:
      "A strong full-stack case study showing real-time application architecture across .NET and React.",
    technologies: ["ASP.NET Core", "React", "TypeScript", "SignalR", "Entity Framework", "C#", "REST APIs"],
    artwork: "realtime",
  },
  {
    slug: "realtime-converter",
    title: "Realtime Converter",
    subtitle: "Spring Boot conversion and tracking dashboard",
    repository: "https://github.com/Muskan-zehra12/Realtime-_Converter",
    categories: ["Java/.NET", "Full Stack", "Web"],
    featured: true,
    status: "Completed",
    summary:
      "A Spring Boot application for currency conversion, cryptocurrency tracking, unit conversion, authentication, API integration, caching, and responsive dashboard workflows.",
    problem:
      "Users often need multiple conversion utilities across currencies, crypto prices, and units, but fragmented tools make repeated lookups inefficient.",
    solution:
      "Realtime Converter centralizes conversion workflows in an authenticated application dashboard backed by Java and Spring Boot.",
    contribution:
      "Built application workflows around conversion features, API-backed data retrieval, caching considerations, authentication, and responsive dashboard structure.",
    features: [
      "Currency conversion",
      "Cryptocurrency tracking",
      "Unit conversion",
      "Authentication",
      "External API integration",
      "Caching",
      "Responsive dashboard",
    ],
    architecture: [
      "Spring Boot backend for conversion workflows",
      "API integration layer for live data",
      "Caching layer to reduce repeated requests",
      "Responsive dashboard interface",
      "Authentication-aware user flow",
    ],
    challenges: [
      "Handling third-party API availability gracefully",
      "Keeping conversion results clear and scannable",
      "Balancing live data needs with caching",
    ],
    decisions: [
      "Use Spring Boot for structured Java backend development",
      "Separate API integration and conversion concerns",
      "Use caching for repeated external-data workflows",
    ],
    result:
      "A Java/Spring case study showing API integration, authenticated workflows, and utility dashboard design.",
    technologies: ["Java", "Spring Boot", "REST APIs", "Authentication", "Caching", "Responsive UI", "API Integration"],
    artwork: "converter",
  },
  {
    slug: "shophub",
    title: "ShopHub",
    subtitle: "E-commerce style web application",
    repository: "https://github.com/Muskan-zehra12/ShopHub",
    categories: ["Web", "Full Stack"],
    featured: false,
    status: "In development",
    summary:
      "A commerce-oriented application included as a secondary project because public repository details should be confirmed before presenting it as a flagship case study.",
    problem: "Commerce interfaces need clear product browsing, state management, and checkout-oriented user flows.",
    solution: "A web application structure for product browsing and commerce-style interactions.",
    contribution: "Kept as a secondary portfolio entry pending more verified project detail.",
    features: ["Product-oriented UI", "Responsive web interface", "Commerce-style structure"],
    architecture: ["Frontend application", "Product data views", "User interaction flow"],
    challenges: ["Confirming public repository details before making stronger claims"],
    decisions: ["Present as secondary work until the owner confirms scope and deployment status"],
    result: "A supporting project that can be expanded once more repository details are verified.",
    technologies: ["React", "JavaScript", "CSS", "Web UI"],
    artwork: "commerce",
  },
];

export const projectCategories = ["All", "AI", "Full Stack", "Web", "Java/.NET"] as const;

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}
