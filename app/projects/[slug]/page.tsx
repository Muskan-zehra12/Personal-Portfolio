import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Github } from "lucide-react";
import Link from "next/link";
import { ProjectArtwork } from "@/components/projects/ProjectArtwork";
import { getGitHubRepository } from "@/lib/github";
import { formatDate } from "@/lib/utils";
import { getProjectBySlug, projects } from "@/data/projects";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const repo = await getGitHubRepository(project.repository);
  const index = projects.findIndex((item) => item.slug === project.slug);
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  return (
    <main id="main" className="pt-24">
      <article className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <Link href="/#projects" className="button button-ghost mb-8 inline-flex">
          <ArrowLeft size={16} />
          Back to projects
        </Link>
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <span className="status-badge">{project.status}</span>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-6xl">{project.title}</h1>
            <p className="mt-4 text-xl text-cyan-200 light:text-cyan-700">{project.subtitle}</p>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">{project.summary}</p>
            {project.responsibleNote ? <p className="mt-4 rounded-lg border border-amber-300/25 bg-amber-300/10 p-3 text-sm text-amber-100 light:text-amber-800">{project.responsibleNote}</p> : null}
            <div className="mt-6 flex flex-wrap gap-2">
              {project.technologies.map((technology) => (
                <span key={technology} className="skill-pill">
                  {technology}
                </span>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={project.repository} target="_blank" rel="noopener noreferrer" className="button button-primary">
                <Github size={17} />
                Repository
              </a>
              {project.liveUrl ? (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="button button-secondary">
                  Live deployment
                </a>
              ) : null}
            </div>
          </div>
          <ProjectArtwork project={project} />
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-4">
          <Info label="Language" value={repo?.language ?? project.technologies[0]} />
          <Info label="Stars" value={String(repo?.stargazers_count ?? 0)} />
          <Info label="Updated" value={formatDate(repo?.updated_at)} />
          <Info label="Category" value={project.categories.join(", ")} />
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <CaseBlock title="Problem" items={[project.problem]} />
          <CaseBlock title="Proposed Solution" items={[project.solution]} />
          <CaseBlock title="My Contribution" items={[project.contribution]} />
          <CaseBlock title="Main Features" items={project.features} />
          <CaseBlock title="Architecture / Workflow" items={project.architecture} />
          <CaseBlock title="Challenges" items={project.challenges} />
          <CaseBlock title="Technical Decisions" items={project.decisions} />
          <CaseBlock title="Result / Current Status" items={[project.result]} />
        </div>

        <nav className="mt-12 flex flex-col gap-3 border-t border-border pt-8 sm:flex-row sm:justify-between" aria-label="Project navigation">
          <Link href={`/projects/${previous.slug}`} className="button button-secondary">
            <ArrowLeft size={16} />
            {previous.title}
          </Link>
          <Link href={`/projects/${next.slug}`} className="button button-secondary">
            {next.title}
            <ArrowRight size={16} />
          </Link>
        </nav>
      </article>
    </main>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="surface p-4">
      <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">{label}</p>
      <p className="mt-2 font-medium">{value}</p>
    </div>
  );
}

function CaseBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="surface p-6">
      <h2 className="text-xl font-semibold">{title}</h2>
      <div className="mt-4 grid gap-3 text-sm leading-7 text-muted-foreground">
        {items.map((item) => (
          <p key={item}>{item}</p>
        ))}
      </div>
    </section>
  );
}
