import type { Metadata } from "next";
import SectionTitle from "@/components/SectionTitle";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Proyectos",
  description: "Portafolio de proyectos de desarrollo web — Diego Buitrago.",
};

export default function ProjectsPage() {
  return (
    <div className="py-12">
      <SectionTitle
        title="Proyectos"
        subtitle="Una selección de proyectos en los que he trabajado."
      />
      <div className="grid gap-6 sm:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </div>
  );
}
