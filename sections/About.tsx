"use client";

import { motion } from "framer-motion";

const meta = [
  { label: "Location", value: "Owerri, Imo State, Nigeria" },
  { label: "Education", value: "Petroleum Eng. — FUTO (In Progress)" },
  { label: "Availability", value: "Open — Remote & Freelance" },
  { label: "GitHub", value: "github.com/chukwuka22" },
  { label: "LinkedIn", value: "linkedin.com/in/chukwuka-nwokocha" },
];

export default function About() {
  return (
    <section
      id="about"
      className="border-b border-border px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="section-heading">
          <span className="section-index">01</span>
          <h2 className="font-serif text-3xl text-navy sm:text-4xl">About</h2>
          <span className="section-rule" />
        </div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-5 font-serif text-lg leading-relaxed text-navy/80 sm:text-2xl"
          >
            <p>
              I build tools that solve specific, real problems — not generic
              SaaS templates.
            </p>
            <p className="text-base font-sans leading-relaxed text-navy/60">
              Full-stack developer and Petroleum Engineering student at FUTO. I
              build software that solves specific problems. A solar power sizing
              calculator for engineers. A multi-tenant booking platform for
              beauty businesses. A church directory that runs with zero paid
              APIs. I care more about systems that work than dashboards that
              look pretty. That means dense interfaces, Postgres for data that
              matters, and architecture I can explain in 2 minutes. I’m
              currently taking freelance and entry-level roles to keep shipping
              real products.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col divide-y divide-border border-y border-border"
          >
            {meta.map((row) => (
              <div
                key={row.label}
                className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
              >
                <span className="text-xs uppercase tracking-widest text-navy/50">
                  {row.label}
                </span>
                <span className="break-words text-sm text-navy sm:text-right">
                  {row.value}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
