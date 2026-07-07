import { ProjectCard } from "@/components/ui/ProjectCard";
import { MotionSection } from "@/components/ui/MotionSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/data/projects.data";

export function ProjectsSection() {
  return (
    <MotionSection id="casos" className="py-24">
      <SectionHeading
        eyebrow="Casos"
        title="Proyectos explicados por contexto, construccion e impacto."
        description="No son vitrinas genericas: cada caso muestra el problema operacional, la pieza construida y el tipo de resultado que habilito."
      />
      <div className="mt-12">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </MotionSection>
  );
}
