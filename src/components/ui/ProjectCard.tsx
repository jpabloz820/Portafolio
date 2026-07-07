import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/domain/portfolio/types";
import { Badge } from "@/components/ui/Badge";
import { TechPill } from "@/components/ui/TechPill";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group grid gap-6 border-t border-border py-8 transition-colors hover:border-steel/55 md:grid-cols-[0.78fr_1.22fr]">
      <div className="flex flex-col justify-between gap-5">
        <div>
          <div className="flex items-start justify-between gap-4">
            <h3 className="text-xl font-semibold leading-tight text-foreground">
              {project.title}
            </h3>
            <ArrowUpRight className="mt-1 size-4 text-muted-foreground transition-colors group-hover:text-steel" />
          </div>
          <Badge className="mt-4" tone="signal">
            {project.status}
          </Badge>
        </div>
        <div className="flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <TechPill key={tech} label={tech} />
          ))}
        </div>
      </div>
      <dl className="grid gap-4 text-sm leading-6">
        <div>
          <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-steel">
            Contexto
          </dt>
          <dd className="mt-1 text-muted-foreground">{project.context}</dd>
        </div>
        <div>
          <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-steel">
            Que construi
          </dt>
          <dd className="mt-1 text-muted-foreground">{project.built}</dd>
        </div>
        <div>
          <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-steel">
            Impacto
          </dt>
          <dd className="mt-1 text-muted-foreground">{project.impact}</dd>
        </div>
      </dl>
    </article>
  );
}
