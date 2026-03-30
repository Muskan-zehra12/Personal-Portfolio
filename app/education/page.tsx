"use client";

import { motion } from "framer-motion";
import { GraduationCap, BookOpen, Calendar } from "lucide-react";

const education = [
  {
    institution: "Iqra University",
    degree: "Bachelor of Science in Software Systems Engineering",
    period: "Oct 2022 – Present",
    details: "Currently in 8th Semester with a strong CGPA of 3.64.",
    icon: <GraduationCap size={24} className="text-primary" />,
  },
  {
    institution: "Govt. Girls Comprehensive Higher Secondary School",
    degree: "Intermediate (Pre-Engineering)",
    period: "2019 – 2021",
    details: "Completed Higher Secondary Education with a focus on Mathematics, Physics, and Chemistry.",
    icon: <BookOpen size={24} className="text-primary" />,
  },
];

const coursework = [
  {
    category: "Core Computer Science",
    courses: ["Data Structures & Algorithms", "Object-Oriented Programming", "Operating Systems", "Database Management Systems"],
  },
  {
    category: "Advanced Technology",
    courses: ["Artificial Intelligence", "Computer Vision", "Cloud Computing & Virtualization", "Software Project Management"],
  },
  {
    category: "Engineering Principles",
    courses: ["Software Quality Engineering", "Software Requirement Engineering", "Information Security", "Web Engineering"],
  },
];

export default function Education() {
  return (
    <div className="mx-auto max-w-5xl px-6">
      <section className="py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl">Education</h1>
          <p className="max-w-2xl text-lg text-muted-foreground">
            My academic journey and specialized training in software systems engineering.
          </p>
        </motion.div>

        <div className="space-y-8">
          {education.map((edu, index) => (
            <motion.div
              key={edu.institution}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative flex gap-8 rounded-3xl border border-border bg-card p-8 transition-colors hover:border-primary/30"
            >
              <div className="hidden shrink-0 sm:block">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary">
                  {edu.icon}
                </div>
              </div>
              <div>
                <div className="mb-4 flex flex-wrap items-center gap-2 text-sm font-medium text-primary">
                  <Calendar size={14} /> {edu.period}
                </div>
                <h3 className="mb-2 text-2xl font-bold">{edu.institution}</h3>
                <p className="mb-4 text-lg font-medium text-muted-foreground">{edu.degree}</p>
                <p className="leading-relaxed text-muted-foreground">{edu.details}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="py-24">
        <div className="mb-12">
          <h2 className="text-3xl font-bold tracking-tight">Relevant Coursework</h2>
          <p className="mt-4 text-muted-foreground">
            Specialized courses that have shaped my technical foundation.
          </p>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {coursework.map((category, index) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="rounded-2xl border border-border bg-secondary/20 p-8"
            >
              <h3 className="mb-6 text-xl font-bold text-primary">{category.category}</h3>
              <ul className="space-y-3">
                {category.courses.map((course) => (
                  <li key={course} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/40" />
                    {course}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
