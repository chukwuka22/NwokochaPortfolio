import { projects } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";

export default function Projects() {
  return (
    <section id="projects" className="border-b border-border px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="section-heading">
          <span className="section-index">03</span>
          <h2 className="font-serif text-4xl text-navy">Projects</h2>
          <span className="section-rule" />
        </div>

        <div className="divide-y divide-border border-t border-border">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
