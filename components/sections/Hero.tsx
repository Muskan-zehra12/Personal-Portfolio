import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { owner, resume } from "@/data/portfolio";
import { HeroSceneLoader } from "@/components/three/HeroSceneLoader";

export function Hero() {
  return (
    <section id="home" className="section hero-section">
      <div className="hero-copy">
        <span className="status-badge">{owner.availability}</span>
        <h1>{owner.headline}</h1>
        <p className="hero-intro">{owner.intro}</p>
        <div className="role-strip" aria-label="Professional roles">
          {owner.roles.map((role) => (
            <span key={role}>{role}</span>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="button button-primary">
            View Projects
            <ArrowRight size={17} />
          </a>
          <a href="#contact" className="button button-secondary">
            Contact Me
          </a>
        </div>
        <div className="mt-5 flex flex-wrap gap-3">
          <a href={owner.github} target="_blank" rel="noopener noreferrer" className="button button-ghost">
            <Github size={17} />
            GitHub
          </a>
          <a href={owner.linkedin} target="_blank" rel="noopener noreferrer" className="button button-ghost">
            <Linkedin size={17} />
            LinkedIn
          </a>
          <a href={`mailto:${owner.email}`} className="button button-ghost">
            <Mail size={17} />
            Email
          </a>
          {resume.available ? (
            <a href={resume.path} className="button button-ghost" download>
              Download Resume
            </a>
          ) : null}
        </div>
      </div>
      <div className="hero-visual">
        <HeroSceneLoader />
      </div>
    </section>
  );
}
