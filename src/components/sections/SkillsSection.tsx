import { MotionSection } from "@/components/ui/MotionSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechPill } from "@/components/ui/TechPill";
import { skillGroups } from "@/data/skills.data";

export function SkillsSection() {
  return (
    <MotionSection id="skills" className="py-24">
      <div className="grid gap-10 md:grid-cols-[0.75fr_1.25fr]">
        <SectionHeading
          eyebrow="Skills"
          title="Herramientas agrupadas por el tipo de problema que resuelven."
          description="El foco esta en construir, automatizar, consultar datos, observar sistemas y conectar herramientas de seguridad con software usable."
        />
        <div className="grid border-t border-border sm:grid-cols-2">
          {skillGroups.map((group) => (
            <article
              key={group.category}
              className="border-b border-border py-6 sm:pr-6 sm:even:pl-6"
            >
              <h3 className="font-semibold text-foreground">{group.category}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <TechPill key={item} label={item} />
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
