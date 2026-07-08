import { Github, Linkedin, Mail } from "lucide-react";
import type { NavItem, SkillGroup, SocialLink } from "@/types/portfolio";

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://muskan-zehra.vercel.app";

export const owner = {
  name: "Muskan Zehra",
  initials: "MZ",
  location: "Karachi, Pakistan",
  email: "muskanaleem14@gmail.com",
  github: "https://github.com/Muskan-zehra12",
  githubHandle: "Muskan-zehra12",
  linkedin: "https://www.linkedin.com/in/muskanzehra12/",
  title: "AI Engineer & Software Developer",
  availability: "Open to AI & Software Engineering Opportunities",
  headline: "Building Intelligent Software That Solves Real Problems.",
  intro:
    "I’m Muskan Zehra, a Software Engineering graduate focused on AI applications, computer vision, intelligent automation, chatbots, and full-stack product development.",
  summary:
    "Software Engineering graduate building AI-focused applications across computer vision, automation, chatbots, APIs, databases, and polished product interfaces.",
  roles: ["AI Engineer", "AI Automation Developer", "Full-Stack Developer", "Computer Vision Developer"],
};

export const navItems: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const socialLinks: SocialLink[] = [
  { label: "GitHub", href: owner.github, icon: Github },
  { label: "LinkedIn", href: owner.linkedin, icon: Linkedin },
  { label: "Email", href: `mailto:${owner.email}`, icon: Mail },
];

export const stats = [
  { value: "2", label: "Internships completed" },
  { value: "~5 mo", label: "Combined internship experience" },
  { value: "4+", label: "Production-style flagship projects" },
  { value: "BS", label: "Software Engineering completed" },
];

export const aboutHighlights = [
  "AI-focused application development with an emphasis on computer vision, image workflows, and responsible presentation of model output.",
  "Backend development with Python, FastAPI, REST APIs, SQL-backed persistence, and integration-friendly service boundaries.",
  "Frontend and full-stack delivery with React, Next.js, TypeScript, Tailwind CSS, and recruiter-ready product interfaces.",
  "Active interest in LLM applications, AI agents, retrieval-augmented generation, prompt engineering, and automation workflows.",
];

export const experienceEntries = [
  {
    title: "Software Development Internships",
    summary: "Two internships completed, approximately five months combined experience.",
    verified: true,
    details: [
      "Public portfolio sources do not include verified company names, exact dates, or quantified outcomes.",
      "This section intentionally avoids fabricated responsibilities, clients, or metrics.",
    ],
  },
  // Add verified entries here when the owner provides company names, dates, responsibilities, and achievements.
  // Example fields to confirm before publishing: company, role title, location, start/end dates, tech stack, and measurable contributions.
];

export const skillGroups: SkillGroup[] = [
  {
    title: "AI and Machine Learning",
    description: "Applied in portfolio and production-style project work.",
    level: "Applied",
    skills: ["Python", "Computer Vision", "OpenCV", "Machine Learning", "Image Classification", "YOLO", "Grad-CAM", "AI APIs", "Prompt Engineering"],
  },
  {
    title: "AI Systems Being Developed",
    description: "Current growth areas for AI product engineering.",
    level: "Currently exploring",
    skills: ["LLM Applications", "AI Agents", "Retrieval-Augmented Generation", "AI Automation"],
  },
  {
    title: "Frontend",
    description: "Interfaces, dashboards, and polished web experiences.",
    level: "Applied",
    skills: ["React", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    title: "Backend",
    description: "APIs, service workflows, and application backends.",
    level: "Working knowledge",
    skills: ["FastAPI", "ASP.NET Core", "C#", "REST APIs", "Spring Boot", "Java", "Node.js"],
  },
  {
    title: "Databases",
    description: "Persistence layers used across full-stack projects.",
    level: "Working knowledge",
    skills: ["SQL Server", "SQLite", "MySQL", "Entity Framework Core", "SQLAlchemy"],
  },
  {
    title: "Tools and Deployment",
    description: "Collaboration, deployment, and integration tooling.",
    level: "Working knowledge",
    skills: ["Git", "GitHub", "Vercel", "GitHub Actions", "Azure fundamentals", "API integrations"],
  },
];

export const education = [
  {
    institution: "Iqra University",
    degree: "Bachelor of Science in Software Engineering",
    status: "Completed",
    detail: "CGPA 3.64 is retained from the existing portfolio content and should be confirmed before using in a resume.",
  },
  {
    institution: "Govt. Girls Comprehensive Higher Secondary School",
    degree: "Intermediate, Pre-Engineering",
    status: "Completed",
    detail: "Mathematics, Physics, and Chemistry focus.",
  },
];

export const certifications = [
  "Cloud Computing from A to Z",
  "JavaScript & React.JS from A to Z",
  "Amazon Clone Using HTML, CSS & JavaScript",
  "Instagram Auth Clone Backend using Node.JS, Express & JS",
  "OYO Object Detection using OpenCV",
  "Forage Software Engineering job simulation",
];

export const resume = {
  available: false,
  path: "/resume.pdf",
  note: "Place a verified resume PDF at public/resume.pdf to enable the download button.",
};
