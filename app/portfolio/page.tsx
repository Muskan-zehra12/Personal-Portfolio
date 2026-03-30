"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github, Award, CheckCircle2 } from "lucide-react";

const projects = [
  {
    title: "Skintelli",
    subtitle: "Final Year Project - Phase I",
    description: "Developing a smart application for skin analysis utilizing Artificial Intelligence algorithms for image processing and analysis. Focus on accurate detection and user-friendly interface.",
    tags: ["AI", "Image Processing", "Python", "GitHub"],
    github: "https://github.com/Muskan-zehra12",
  },
  {
    title: "Azure Disaster Response Platform",
    subtitle: "Cloud & DevOps Project",
    description: "Deployed a disaster response management application using Microsoft Azure Static Web Apps. Implemented CI/CD pipelines via GitHub Actions to automate deployment.",
    tags: ["Azure", "CI/CD", "GitHub Actions", "Cloud Scalability"],
    github: "https://github.com/Muskan-zehra12",
  },
  {
    title: "Realtime Converter",
    subtitle: "Java Application",
    description: "Developed a Java-based application for dynamic real-time conversions, applying Object-Oriented Programming (OOP) principles and robust data handling logic.",
    tags: ["Java", "OOP", "Data Handling", "CLI"],
    github: "https://github.com/Muskan-zehra12",
  },
];

const certifications = [
  "Cloud Computing from A to Z",
  "JavaScript & React.JS from A to Z",
  "Amazon Clone Using HTML, CSS & JavaScript",
  "Instagram Auth Clone Backend using Node.JS, Express & JS",
  "OYO Object Detection using OpenCV",
  "Forage Software Engineering job simulation",
];

export default function Portfolio() {
  return (
    <div className="mx-auto max-w-5xl px-6">
      <section className="py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl">Portfolio</h1>
          <p className="max-w-2xl text-lg text-muted-foreground">
            A showcase of my projects in AI, Cloud Computing, and Software Engineering.
          </p>
        </motion.div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5"
            >
              <div className="mb-4 flex items-start justify-between">
                <div className="rounded-lg bg-primary/10 p-2 text-primary">
                  <Github size={20} />
                </div>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground transition-colors hover:text-primary"
                >
                  <ExternalLink size={18} />
                </a>
              </div>
              <h3 className="text-xl font-bold">{project.title}</h3>
              <p className="mb-2 text-sm font-medium text-primary">{project.subtitle}</p>
              <p className="mb-6 flex-1 text-sm leading-relaxed text-muted-foreground">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-secondary px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-secondary-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="py-24">
        <div className="rounded-3xl border border-border bg-secondary/30 p-8 md:p-12">
          <div className="mb-12 flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
              <Award size={24} />
            </div>
            <h2 className="text-3xl font-bold tracking-tight">Certifications & Bootcamps</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                viewport={{ once: true }}
                className="flex items-center gap-3 rounded-xl border border-border/50 bg-background p-4"
              >
                <CheckCircle2 size={18} className="shrink-0 text-primary" />
                <span className="text-sm font-medium">{cert}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
