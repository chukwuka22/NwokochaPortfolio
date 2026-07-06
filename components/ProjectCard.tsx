"use client";

import { motion } from "framer-motion";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
  index: number;
}

const rowVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, delay: index * 0.08, ease: "easeOut" },
  }),
};

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const number = String(index + 1).padStart(2, "0");
  const href = project.live ?? project.github;
  const linkLabel = project.live ? "Live" : project.github ? "Repo" : project.status;

  const body = (
    <>
      <div className="w-10 shrink-0 font-serif text-xl text-navy/30 sm:w-20 sm:text-3xl">
        {number}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="text-xs font-medium uppercase tracking-widest text-accent">
            {project.category}
          </span>
          <span className="text-xs uppercase tracking-widest text-navy/40">
            · {linkLabel}
          </span>
        </div>

        <h3 className="mt-2 font-serif text-xl text-navy sm:text-3xl">{project.title}</h3>

        <p className="mt-3 max-w-2xl text-sm text-navy/70 sm:text-base">{project.desc}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span key={tag} className="border border-border px-2.5 py-1 text-xs text-navy/60">
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="hidden shrink-0 self-start text-navy/40 transition-colors group-hover:text-accent sm:block">
        ↗
      </div>
    </>
  );

  const className =
    "group flex items-start gap-4 px-4 py-8 -mx-4 transition-colors hover:bg-navy/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent sm:gap-6 sm:py-10 sm:px-6 sm:-mx-6";

  // Row only links out once a project has a live URL or, failing that, a
  // GitHub repo. Otherwise it's a static row — no dead link.
  if (href) {
    return (
      <motion.a
        href={href}
        target="_blank"
        rel="noreferrer noopener"
        custom={index}
        variants={rowVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        aria-label={`Visit ${project.title}`}
        className={className}
      >
        {body}
      </motion.a>
    );
  }

  return (
    <motion.div
      custom={index}
      variants={rowVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      className={className}
    >
      {body}
    </motion.div>
  );
}