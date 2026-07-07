import type { LucideIcon } from "lucide-react";

export type SocialLink = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export type Profile = {
  name: string;
  role: string;
  location: string;
  email: string;
  headline: string;
  summary: string;
  availability: string;
  cvPublicUrl: string;
  links: SocialLink[];
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  focus: string;
  bullets: string[];
  stack: string[];
};

export type ProjectStatus =
  | "Produccion interna"
  | "Prototipo funcional"
  | "Proyecto academico"
  | "Mantenimiento y evolucion";

export type Project = {
  title: string;
  context: string;
  built: string;
  impact: string;
  stack: string[];
  status: ProjectStatus;
};

export type SkillGroup = {
  category: string;
  items: string[];
};

export type EducationItem = {
  title: string;
  institution: string;
  meta?: string;
};

export type NavItem = {
  label: string;
  href: string;
};
