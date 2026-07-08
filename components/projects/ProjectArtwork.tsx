import type { Project } from "@/types/portfolio";

export function ProjectArtwork({ project }: { project: Project }) {
  return (
    <div className={`project-art project-art-${project.artwork}`} aria-hidden="true">
      <div className="art-grid" />
      <div className="art-panel art-panel-one" />
      <div className="art-panel art-panel-two" />
      <div className="art-node art-node-one" />
      <div className="art-node art-node-two" />
      <div className="art-line" />
    </div>
  );
}
