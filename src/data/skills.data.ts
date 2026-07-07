import type { SkillGroup } from "@/domain/portfolio/types";

export const skillGroups: SkillGroup[] = [
  {
    category: "Backend",
    items: ["C#", ".NET", "Java", "Spring Boot", "Python", "FastAPI"],
  },
  {
    category: "Frontend",
    items: ["React", "Angular", "HTML", "CSS", "Tailwind"],
  },
  {
    category: "Datos",
    items: ["SQL Server", "MongoDB", "Power BI", "Excel"],
  },
  {
    category: "DevOps / Tools",
    items: ["Git", "Docker", "Jenkins", "CI/CD", "AWS"],
  },
  {
    category: "Automatizacion / IA",
    items: ["n8n", "RAG", "Asistentes internos", "Bases vectoriales"],
  },
  {
    category: "Observabilidad / Ciberseguridad",
    items: ["Dynatrace", "Fortinet", "Netskope"],
  },
];
