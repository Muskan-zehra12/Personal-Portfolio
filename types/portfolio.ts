import type { LucideIcon } from "lucide-react";

export type ProjectCategory = "AI" | "Full Stack" | "Web" | "Java/.NET";

export type ProjectStatus = "Completed" | "In development" | "Educational project";

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  repository: string;
  liveUrl?: string;
  categories: ProjectCategory[];
  featured: boolean;
  status: ProjectStatus;
  summary: string;
  responsibleNote?: string;
  problem: string;
  solution: string;
  contribution: string;
  features: string[];
  architecture: string[];
  challenges: string[];
  decisions: string[];
  result: string;
  technologies: string[];
  artwork: "neural" | "chatbot" | "realtime" | "converter" | "commerce";
};

export type SkillGroup = {
  title: string;
  description: string;
  skills: string[];
  level: "Applied" | "Working knowledge" | "Currently exploring";
};

export type ExperienceEntry = {
  title: string;
  summary: string;
  verified: boolean;
  details: string[];
};

export type NavItem = {
  label: string;
  href: string;
};

export type SocialLink = {
  label: string;
  href: string;
  icon: LucideIcon;
};
