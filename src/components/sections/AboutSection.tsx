import { FileCode2, Network, Radar, Workflow } from "lucide-react";
import { MotionSection } from "@/components/ui/MotionSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { profile } from "@/data/profile.data";

const notes = [
  {
    title: "Backend y APIs",
    body: "Servicios con foco en integraciones, datos de operacion y documentacion clara.",
    icon: Network,
  },
  {
    title: "Frontend operativo",
    body: "Interfaces para consultar, auditar y ejecutar procesos internos sin friccion.",
    icon: FileCode2,
  },
  {
    title: "Automatizacion e IA",
    body: "Flujos con n8n, RAG y asistentes que ayudan a leer documentos y acelerar consultas.",
    icon: Workflow,
  },
  {
    title: "Observabilidad",
    body: "Lectura de senales tecnicas para detectar anomalias y mejorar confiabilidad.",
    icon: Radar,
  },
];

export function AboutSection() {
  return (
    <MotionSection id="perfil">
      <div className="grid gap-10 md:grid-cols-[0.85fr_1.15fr]">
        <SectionHeading
          eyebrow="Perfil"
          title="Ingeniero informatico con criterio tecnico, liderazgo y enfoque colaborativo."
          description={profile.summary}
        />
        <div className="grid border-t border-border sm:grid-cols-2">
          {notes.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="border-b border-border py-6 sm:pr-6 sm:even:pl-6"
              >
                <Icon className="size-5 text-steel" />
                <h3 className="mt-4 font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {item.body}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </MotionSection>
  );
}
