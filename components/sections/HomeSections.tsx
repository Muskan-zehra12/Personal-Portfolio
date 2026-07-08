import type { ReactNode } from "react";
import { ExternalLink, Github, MapPin, Mail, ShieldCheck } from "lucide-react";
import { aboutHighlights, certifications, education, experienceEntries, owner, resume, skillGroups, stats } from "@/data/portfolio";
import { projects } from "@/data/projects";
import { formatDate } from "@/lib/utils";
import type { GitHubRepository } from "@/lib/github";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { ProjectFilters } from "@/components/projects/ProjectFilters";
import { ContactForm } from "@/components/sections/ContactForm";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";

export function AboutSection() {
  return (
    <SectionReveal>
      <section id="about" className="section">
        <div className="section-heading">
          <span className="eyebrow">About</span>
          <h2>AI-focused software engineer with full-stack product instincts.</h2>
          <p>
            {owner.summary} I care about useful workflows, clear interfaces, typed APIs, and credible AI experiences that communicate limitations honestly.
          </p>
        </div>
        <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="surface p-6">
            <div className="grid gap-4">
              {aboutHighlights.map((item) => (
                <div key={item} className="flex gap-3">
                  <ShieldCheck className="mt-1 shrink-0 text-cyan-300 light:text-cyan-700" size={18} />
                  <p className="text-sm leading-7 text-muted-foreground">{item}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat) => (
              <div key={stat.label} className="surface p-5">
                <p className="text-3xl font-semibold text-cyan-200 light:text-cyan-700">{stat.value}</p>
                <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SectionReveal>
  );
}

export function ExperienceSection() {
  return (
    <SectionReveal>
      <section id="experience" className="section">
        <div className="section-heading">
          <span className="eyebrow">Experience</span>
          <h2>Credible experience without inflated claims.</h2>
          <p>Internship details are intentionally conservative until company names, dates, and achievements are verified.</p>
        </div>
        <div className="timeline">
          {experienceEntries.map((entry) => (
            <article key={entry.title} className="timeline-item">
              <div className="timeline-dot" />
              <div className="surface p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-xl font-semibold">{entry.title}</h3>
                  <span className="tech-tag">{entry.verified ? "Verified summary" : "Needs confirmation"}</span>
                </div>
                <p className="mt-3 text-muted-foreground">{entry.summary}</p>
                <ul className="mt-4 grid gap-2 text-sm text-muted-foreground">
                  {entry.details.map((detail) => (
                    <li key={detail}>• {detail}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>
    </SectionReveal>
  );
}

export function ProjectsSection({ repos }: { repos: Record<string, GitHubRepository | null> }) {
  return (
    <SectionReveal>
      <section id="projects" className="section">
        <div className="section-heading">
          <span className="eyebrow">Projects</span>
          <h2>Flagship work across AI, automation, real-time systems, and full-stack apps.</h2>
          <p>Each project links to its own repository and case-study page. Live demo links are omitted unless a working deployment is verified.</p>
        </div>
        <div className="mb-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {projects
            .filter((project) => project.featured)
            .map((project) => {
              const repo = repos[project.slug];
              return (
                <div key={project.slug} className="surface p-4">
                  <p className="text-sm font-medium">{project.title}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {repo?.language ?? project.technologies[0]} · Updated {formatDate(repo?.updated_at)}
                  </p>
                </div>
              );
            })}
        </div>
        <ProjectFilters />
      </section>
    </SectionReveal>
  );
}

export function SkillsSection() {
  return (
    <SectionReveal>
      <section id="skills" className="section">
        <div className="section-heading">
          <span className="eyebrow">Skills</span>
          <h2>Grouped by practical application, not fake percentage bars.</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((group) => (
            <article key={group.title} className="surface p-6">
              <div className="mb-4 flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-semibold">{group.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{group.description}</p>
                </div>
                <span className="tech-tag">{group.level}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span key={skill} className="skill-pill">
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </SectionReveal>
  );
}

export function EducationSection() {
  return (
    <SectionReveal>
      <section id="education" className="section">
        <div className="section-heading">
          <span className="eyebrow">Education</span>
          <h2>Software Engineering foundation completed.</h2>
        </div>
        <div className="grid gap-5 lg:grid-cols-[1fr_0.9fr]">
          <div className="grid gap-4">
            {education.map((item) => (
              <article key={item.institution} className="surface p-6">
                <p className="text-sm text-cyan-200 light:text-cyan-700">{item.status}</p>
                <h3 className="mt-2 text-xl font-semibold">{item.institution}</h3>
                <p className="mt-1 text-muted-foreground">{item.degree}</p>
                <p className="mt-3 text-sm text-muted-foreground">{item.detail}</p>
              </article>
            ))}
          </div>
          <div className="surface p-6">
            <h3 className="text-xl font-semibold">Certifications</h3>
            <p className="mt-2 text-sm text-muted-foreground">Only certifications already present in the existing portfolio content are shown.</p>
            <div className="mt-5 grid gap-2">
              {certifications.map((certification) => (
                <p key={certification} className="rounded-lg border border-border bg-muted px-3 py-2 text-sm">
                  {certification}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>
    </SectionReveal>
  );
}

export function ContactSection() {
  return (
    <SectionReveal>
      <section id="contact" className="section pb-24">
        <div className="section-heading">
          <span className="eyebrow">Contact</span>
          <h2>Available for AI, automation, chatbot, Python/FastAPI, and full-stack roles.</h2>
          <p>Use the form or reach out directly through email, GitHub, or LinkedIn.</p>
        </div>
        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="surface p-6">
            <div className="grid gap-4">
              <ContactLink icon={<Mail size={18} />} label="Email" value={owner.email} href={`mailto:${owner.email}`} />
              <ContactLink icon={<Github size={18} />} label="GitHub" value={`@${owner.githubHandle}`} href={owner.github} />
              <ContactLink icon={<ExternalLink size={18} />} label="LinkedIn" value="Muskan Zehra" href={owner.linkedin} />
              <div className="contact-row">
                <MapPin size={18} />
                <div>
                  <p className="text-sm text-muted-foreground">Location</p>
                  <p className="font-medium">{owner.location}</p>
                </div>
              </div>
              <CopyEmailButton />
              {!resume.available ? <p className="text-xs text-muted-foreground">{resume.note}</p> : null}
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </SectionReveal>
  );
}

function ContactLink({ icon, label, value, href }: { icon: ReactNode; label: string; value: string; href: string }) {
  return (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="contact-row">
      {icon}
      <span>
        <span className="block text-sm text-muted-foreground">{label}</span>
        <span className="font-medium">{value}</span>
      </span>
    </a>
  );
}
