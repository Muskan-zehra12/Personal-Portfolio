import { projects } from "@/data/projects";

export type GitHubRepository = {
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  updated_at: string;
  html_url: string;
};

function repoApiUrl(repository: string) {
  const url = new URL(repository);
  const [, owner, repo] = url.pathname.split("/");
  return `https://api.github.com/repos/${owner}/${repo}`;
}

export async function getGitHubRepository(repository: string): Promise<GitHubRepository | null> {
  try {
    const response = await fetch(repoApiUrl(repository), {
      headers: {
        Accept: "application/vnd.github+json",
        ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
      },
      next: { revalidate: 3600 },
    });

    if (!response.ok) return null;
    return (await response.json()) as GitHubRepository;
  } catch {
    return null;
  }
}

export async function getFeaturedRepositoryData() {
  const featured = projects.filter((project) => project.featured);
  const entries = await Promise.all(
    featured.map(async (project) => [project.slug, await getGitHubRepository(project.repository)] as const),
  );

  return Object.fromEntries(entries);
}
