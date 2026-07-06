"use client";

import { motion } from "framer-motion";

const links = [
  {
    label: "Email",
    value: "nwokochachukwuka474@gmail.com",
    href: "mailto:nwokochachukwuka474@gmail.com",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/chukwuka-nwokocha",
    href: "https://www.linkedin.com/in/chukwuka-nwokocha-3134aa404/",
  },
  {
    label: "GitHub",
    value: "github.com/chukwuka22",
    href: "https://github.com/chukwuka22",
  },
];

const meta = [
  { label: "Phone", value: "+234 704 077 0991" },
  { label: "Location", value: "Owerri, Imo State, Nigeria" },
  { label: "Availability", value: "Remote & Freelance" },
  { label: "Response Time", value: "Within 24 hours" },
];

export default function Contact() {
  return (
    <section id="contact" className="section-dark px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="section-heading">
          <span className="section-index">04</span>
          <h2 className="font-serif text-3xl sm:text-4xl">Contact</h2>
          <span className="section-rule" />
        </div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.5 }}
          className="max-w-xl font-serif text-xl leading-snug text-paper/90 sm:text-3xl"
        >
          Open to remote roles, freelance projects, and collaboration.
          Let's build something worth using.
        </motion.p>

        <div className="mt-10 grid grid-cols-1 gap-10 md:mt-14 md:grid-cols-2 md:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col divide-y divide-border-dark border-y border-border-dark"
          >
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.label === "Email" ? undefined : "_blank"}
                rel={link.label === "Email" ? undefined : "noreferrer noopener"}
                className="group flex items-center justify-between gap-3 py-5 transition-colors hover:text-accent-soft"
              >
                <div className="min-w-0">
                  <div className="text-xs uppercase tracking-widest text-paper/50">
                    {link.label}
                  </div>
                  <div className="mt-1 break-words text-sm text-paper">{link.value}</div>
                </div>
                <span className="shrink-0 text-paper/40 transition-colors group-hover:text-accent-soft">
                  ↗
                </span>
              </a>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col divide-y divide-border-dark border-y border-border-dark"
          >
            {meta.map((row) => (
              <div
                key={row.label}
                className="flex flex-col gap-1 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
              >
                <span className="text-xs uppercase tracking-widest text-paper/50">
                  {row.label}
                </span>
                <span className="text-sm text-paper sm:text-right">{row.value}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}