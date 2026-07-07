import { GraduationCap } from "lucide-react";
import { MotionSection } from "@/components/ui/MotionSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { education } from "@/data/education.data";

export function EducationSection() {
  return (
    <MotionSection id="formacion" className="py-24">
      <SectionHeading
        eyebrow="Formacion"
        title="Base academica y certificaciones conectadas con software, datos y ciberseguridad."
      />
      <div className="mt-10 grid border-t border-border md:grid-cols-2">
        {education.map((item) => (
          <article
            key={`${item.title}-${item.institution}`}
            className="flex gap-4 border-b border-border py-5 md:pr-6 md:even:pl-6"
          >
            <GraduationCap className="mt-1 size-5 shrink-0 text-steel" />
            <div>
              <h3 className="font-semibold text-foreground">{item.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {item.institution}
              </p>
              {item.meta ? (
                <p className="mt-2 font-mono text-xs text-signal">{item.meta}</p>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </MotionSection>
  );
}
