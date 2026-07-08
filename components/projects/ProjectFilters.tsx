"use client";

import { useMemo, useState } from "react";
import { ExternalLink, Github, Layers } from "lucide-react";
import Link from "next/link";
import { projectCategories, projects } from "@/data/projects";
import { cn } from "@/lib/utils";
import type { ProjectCategory } from "@/types/portfolio";
import { ProjectArtwork } from "@/components/projects/ProjectArtwork";

type Filter = (typeof projectCategories)[number];

export function ProjectFilters() {
  const [filter, setFilter] = useState<Filter>("All");
  const filtered = useMemo(
    () => projects.filter((project) => filter === "All" || project.categories.includes(filter as ProjectCategory)),
    [filter],
  );

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2" aria-label="Project filters">
        {projectCategories.map((category) => (
          <button key={category} type="button" onClick={() => setFilter(category)} className={cn("filter-button", filter === category && "filter-button-active")}>
            {category}
          </button>
        ))}
      </div>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((project) => (
          <article key={project.slug} className="project-card">
            <ProjectArtwork project={project} />
            <div className="flex flex-1 flex-col p-5">
              <div className="mb-3 flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 text-xs text-cyan-200 light:text-cyan-700">
                  <Layers size={13} />
                  {project.categories[0]}
                </span>
                <span className="text-xs text-muted-foreground">{project.status}</span>
              </div>
              <h3 className="text-xl font-semibold">{project.title}</h3>
              <p className="mt-1 text-sm text-cyan-200 light:text-cyan-700">{project.subtitle}</p>
              <p className="mt-4 flex-1 text-sm leading-6 text-muted-foreground">{project.summary}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.technologies.slice(0, 5).map((tech) => (
                  <span key={tech} className="tech-tag">
                    {tech}
                  </span>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                <Link href={`/projects/${project.slug}`} className="button button-primary">
                  Case Study
                </Link>
                <a href={project.repository} target="_blank" rel="noopener noreferrer" className="button button-secondary">
                  <Github size={16} />
                  GitHub
                </a>
                {project.liveUrl ? (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="button button-secondary">
                    <ExternalLink size={16} />
                    Live
                  </a>
                ) : null}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
