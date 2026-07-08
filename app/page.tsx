import { Hero } from "@/components/sections/Hero";
import { AboutSection, ContactSection, EducationSection, ExperienceSection, ProjectsSection, SkillsSection } from "@/components/sections/HomeSections";
import { getFeaturedRepositoryData } from "@/lib/github";

export default async function Home() {
  const repos = await getFeaturedRepositoryData();

  return (
    <main id="main">
      <Hero />
      <AboutSection />
      <ExperienceSection />
      <ProjectsSection repos={repos} />
      <SkillsSection />
      <EducationSection />
      <ContactSection />
    </main>
  );
}
