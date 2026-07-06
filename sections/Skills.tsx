"use client";

import { motion } from "framer-motion";

const groups = [
  {
    label: "Frontend",
    title: "Development",
    tags: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"],
  },
  {
    label: "Backend",
    title: "Data & Auth",
    tags: ["PostgreSQL", "Prisma", "Supabase", "NextAuth", "Bun"],
  },
  {
    label: "Workflow",
    title: "Tools & Deployment",
    tags: ["Git", "GitHub", "VS Code", "Claude Code", "Vercel"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="border-b border-border px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="section-heading">
          <span className="section-index">02</span>
          <h2 className="font-serif text-3xl text-navy sm:text-4xl">Skills</h2>
          <span className="section-rule" />
        </div>

        <div className="grid grid-cols-1 divide-y divide-border border border-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {groups.map((group, index) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="p-6 sm:p-8"
            >
              <span className="text-xs font-medium uppercase tracking-widest text-accent">
                {group.label}
              </span>
              <h3 className="mt-2 font-serif text-2xl text-navy">{group.title}</h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {group.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-border px-3 py-1.5 text-sm text-navy/80 transition-colors hover:border-accent/50 hover:text-navy"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}