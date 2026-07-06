export type ProjectStatus = "Live" | "In Development" | "Spec Complete";

export interface Project {
  id: string;
  category: string;
  title: string;
  desc: string;
  tags: string[];
  status: ProjectStatus;
  /** Card links straight here when set. */
  live?: string;
  /** Fallback link when there's no live deployment yet. */
  github?: string;
}

export const projects: Project[] = [
  {
    id: "solar-pv-designer",
    category: "Engineering Tools",
    title: "Solar PV Designer",
    desc: "A load analysis calculator for engineers and technicians — sizes solar panels, batteries, inverters, and charge controllers from real load inputs.",
    tags: ["JavaScript", "HTML5", "CSS3"],
    status: "Live",
    live: "https://solarpvdesigner.netlify.app/",
  },
  {
    id: "glowreserve",
    category: "SaaS Marketplace",
    title: "GlowReserve",
    desc: "A full-stack multi-tenant beauty marketplace for Nigeria — customers discover and book salons, spas, and beauty businesses with role-based dashboards for customers, owners, and admins, real-time slot generation, booking approvals, identity verification, and staff management.",
    tags: ["Next.js 16", "Supabase", "TypeScript", "PWA"],
    status: "Live",
    live: "https://glowreserve.netlify.app/",
  },
  {
    id: "linkup-acm-directory",
    category: "Community & Faith-Based",
    title: "LinkUp — ACM Member Directory",
    desc: "Church members register, get admin-approved, and appear on an interactive map so other verified members can find and contact them directly by WhatsApp or phone.",
    tags: ["Next.js", "TypeScript", "Prisma", "Neon Postgres"],
    status: "In Development",
    github: "https://github.com/chukwuka22/ACM-directory",
  },
];