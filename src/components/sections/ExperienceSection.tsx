import { ExperienceItem } from "@/components/ui/ExperienceItem";
import { MotionSection } from "@/components/ui/MotionSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experience } from "@/data/experience.data";

export function ExperienceSection() {
  return (
    <MotionSection id="experiencia" className="py-24">
      <SectionHeading
        eyebrow="Experiencia"
        title="Trabajo reciente en herramientas internas, seguridad y documentos electronicos."
        description="Una trayectoria corta pero concreta, con entregables que conectan desarrollo, automatizacion, analisis y operacion."
      />
      <div className="mt-12 space-y-12">
        {experience.map((item) => (
          <ExperienceItem key={`${item.company}-${item.role}`} item={item} />
        ))}
      </div>
    </MotionSection>
  );
}
