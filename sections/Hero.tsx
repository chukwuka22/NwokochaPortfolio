"use client";

import { motion } from "framer-motion";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

// Honest, current numbers — update as projects progress.
const stats = [
  { value: "3", label: "Projects Built" },
  { value: "2", label: "Live in Production" },
  { value: "Next.js", label: "Primary Framework" },
  { value: "Open", label: "To Freelance Work" },
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="border-b border-border px-4 py-16 sm:px-6 sm:py-32"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 md:grid-cols-2 md:items-center md:gap-16">
        <motion.div variants={container} initial="hidden" animate="visible">
          <motion.span
            variants={item}
            className="mb-6 inline-block text-xs font-medium uppercase tracking-widest text-accent"
          >
            Available for remote &amp; freelance work
          </motion.span>

          <motion.h1
            variants={item}
            className="font-serif text-4xl leading-[1.1] text-navy sm:text-6xl"
          >
            Chukwuka
            <br />
            <span className="italic text-accent">Nwokocha</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 font-serif text-lg text-navy/70 sm:text-xl"
          >
            Full-Stack Web Developer
          </motion.p>

          <motion.p variants={item} className="mt-6 max-w-md text-navy/70">
            Building pragmatic, utility-focused web tools with Next.js and
            PostgreSQL. Full-Stack Developer & Petroleum Engineering Student I
            build web tools that actually get used. Engineering calculators.
            Multi-tenant SaaS. Community platforms. 3 shipped with Next.js +
            PostgreSQL. No fluff, just utility.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-8 flex flex-wrap items-center gap-6"
          >
            <a
              href="#projects"
              className="bg-cta px-6 py-3 text-xs font-semibold uppercase tracking-widest text-paper shadow-card transition-colors hover:bg-cta/90"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="border-b border-navy/40 pb-0.5 text-xs font-semibold uppercase tracking-widest text-navy transition-colors hover:border-accent hover:text-accent"
            >
              Get In Touch →
            </a>
          </motion.div>
        </motion.div>

        <div className="relative">
          {/* Decorative concentric circles, top-right — purely ornamental, hidden on mobile so it doesn't crowd the stat grid */}
          <svg
            viewBox="0 0 200 200"
            className="pointer-events-none absolute -right-4 -top-16 hidden h-40 w-40 text-accent/25 sm:block sm:h-52 sm:w-52"
            aria-hidden="true"
          >
            <circle
              cx="100"
              cy="100"
              r="90"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            />
            <circle
              cx="100"
              cy="100"
              r="55"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            />
          </svg>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative grid grid-cols-2 divide-x divide-y divide-border border border-border bg-white/40 shadow-card"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="p-4 sm:p-8">
                <div className="font-serif text-2xl text-navy sm:text-4xl">
                  {stat.value}
                </div>
                <div className="mt-2 text-[10px] uppercase tracking-widest text-navy/50 sm:text-xs">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
