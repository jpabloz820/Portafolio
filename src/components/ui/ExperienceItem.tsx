import type { Experience } from "@/domain/portfolio/types";
import { Badge } from "@/components/ui/Badge";
import { TechPill } from "@/components/ui/TechPill";

type ExperienceItemProps = {
  item: Experience;
};

export function ExperienceItem({ item }: ExperienceItemProps) {
  return (
    <article className="grid gap-5 border-t border-border py-8 md:grid-cols-[260px_1fr] md:gap-10">
      <div>
        <Badge tone="steel">{item.period}</Badge>
        <p className="mt-4 text-sm text-muted-foreground">{item.focus}</p>
      </div>
      <div>
        <h3 className="text-xl font-semibold text-foreground">{item.role}</h3>
        <p className="mt-1 text-sm font-medium text-muted-foreground">
          {item.company}
        </p>
        <ul className="mt-5 space-y-3 text-sm leading-6 text-muted-foreground">
          {item.bullets.map((bullet) => (
            <li key={bullet} className="flex gap-3">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-signal" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap gap-2">
          {item.stack.map((tech) => (
            <TechPill key={tech} label={tech} />
          ))}
        </div>
      </div>
    </article>
  );
}
