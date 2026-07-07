import { Github, Linkedin, Mail } from "lucide-react";
import type { Profile } from "@/domain/portfolio/types";

export const profile: Profile = {
  name: "Juan Pablo Zapata Alvarez",
  role: "Ingeniero Informatico y Desarrollador de Software",
  location: "Medellin, Colombia",
  email: "juampa.820@gmail.com",
  headline:
    "Desarrollo herramientas internas, automatizaciones y soluciones web que reducen trabajo manual y hacen mas visible la operacion.",
  summary:
    "Soy Ingeniero Informatico del Politecnico Colombiano Jaime Isaza Cadavid. Me caracterizo por ser una persona integra, con capacidad de liderazgo, compromiso con el trabajo en equipo y buenas relaciones interpersonales. Mi interes por la tecnologia me impulsa a buscar nuevos conocimientos en programacion y areas relacionadas; disfruto abordar desafios complejos y colaborar con otros para encontrar soluciones innovadoras. Tengo fuertes aspiraciones profesionales, metas orientadas al logro de objetivos y el compromiso de seguir creciendo para aportar al avance de la tecnologia.",
  availability:
    "Disponible para conversar sobre desarrollo backend, frontend, automatizacion, observabilidad y soluciones internas.",
  cvPublicUrl: "/docs/TODO-CV-PUBLICO.md",
  links: [
    {
      label: "Correo",
      href: "mailto:juampa.820@gmail.com",
      icon: Mail,
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/juan-pablo-zapata-alvarez-2b9b44301",
      icon: Linkedin,
    },
    {
      label: "GitHub",
      href: "https://github.com/jpabloz820",
      icon: Github,
    },
  ],
};
