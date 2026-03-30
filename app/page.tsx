"use client";

import { motion } from "framer-motion";
import { ArrowRight, Code2, Cloud, Brain, Database, Globe, Smartphone } from "lucide-react";
import Link from "next/link";

const skills = [
  { name: "Web Development", icon: <Globe className="text-blue-500" />, items: ["HTML", "CSS", "JavaScript", "React.JS"] },
  { name: "Cloud Computing", icon: <Cloud className="text-sky-500" />, items: ["Azure Static Web Apps", "CI/CD", "Cloud Foundations"] },
  { name: "Artificial Intelligence", icon: <Brain className="text-purple-500" />, items: ["Computer Vision", "OpenCV", "AI Algorithms"] },
  { name: "Programming", icon: <Code2 className="text-orange-500" />, items: ["Java", "Python", "C", "C++"] },
  { name: "Databases", icon: <Database className="text-green-500" />, items: ["MySQL", "DBMS (CRUD)"] },
  { name: "Core Concepts", icon: <Smartphone className="text-pink-500" />, items: ["OOP", "Data Structures", "SDLC"] },
];

export default function Home() {
  return (
    <div className="mx-auto max-w-5xl px-6">
      {/* Hero Section */}
      <section className="flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            Software Systems Engineering Student
          </span>
          <h1 className="mb-6 text-5xl font-extrabold tracking-tight sm:text-7xl">
            Hi, I'm <span className="text-primary">Muskan Zehra</span>
          </h1>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-muted-foreground sm:text-xl">
            A motivated developer with a passion for Web Development, Cloud Computing, and AI. 
            Currently in my 8th semester with a CGPA of 3.64.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/portfolio"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-8 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:scale-105 active:scale-95"
            >
              View My Work <ArrowRight size={18} />
            </Link>
            <Link
              href="/contact"
              className="inline-flex h-12 items-center justify-center rounded-full border border-input bg-background px-8 text-sm font-medium transition-all hover:bg-accent hover:text-accent-foreground hover:scale-105 active:scale-95"
            >
              Get in Touch
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Summary Section */}
      <section className="py-24 border-y border-border/40">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <h2 className="mb-6 text-3xl font-bold tracking-tight">Profile Summary</h2>
            <p className="text-lg leading-relaxed text-muted-foreground">
              I have a solid foundation in programming languages including Java, Python, and C. 
              My expertise combines technical skills with a deep understanding of Object-Oriented Programming, 
              Data Structures, and the Software Development Life Cycle (SDLC).
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              I am dedicated to building scalable web applications and exploring the frontiers of 
              AI-driven image processing and cloud-native disaster response platforms.
            </p>
          </div>
          <div className="bg-secondary/50 rounded-3xl p-8 flex flex-col justify-center">
            <div className="grid grid-cols-2 gap-8">
              <div>
                <p className="text-4xl font-bold text-primary">3.64</p>
                <p className="text-sm text-muted-foreground">Current CGPA</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-primary">8th</p>
                <p className="text-sm text-muted-foreground">Semester</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-primary">10+</p>
                <p className="text-sm text-muted-foreground">Key Projects</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-primary">5+</p>
                <p className="text-sm text-muted-foreground">Certifications</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-24">
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Technical Arsenal</h2>
          <p className="mt-4 text-muted-foreground">The tools and technologies I use to bring ideas to life.</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-8 transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-secondary transition-colors group-hover:bg-primary/10">
                {skill.icon}
              </div>
              <h3 className="mb-4 text-xl font-bold">{skill.name}</h3>
              <div className="flex flex-wrap gap-2">
                {skill.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
