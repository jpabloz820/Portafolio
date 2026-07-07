import type { Experience } from "@/domain/portfolio/types";

export const experience: Experience[] = [
  {
    company: "EDN - Ecosistemas Digitales de Negocio",
    role: "Desarrollador GDD",
    period: "Marzo 2026 - Actualidad",
    focus: "Document Generator, documentos electronicos y mejora continua.",
    bullets: [
      "Mantenimiento, soporte y evolucion del componente Document Generator.",
      "Analisis de requerimientos funcionales y regulatorios asociados a documentos electronicos.",
      "Colaboracion con lineas de negocio para ajustar soluciones a necesidades reales de operacion.",
      "Mejora continua orientada a estabilidad, eficiencia operativa y cumplimiento normativo.",
    ],
    stack: ["GDD", "Document Generator", "Documentos electronicos", "Soporte", "Regulatorio"],
  },
  {
    company: "Gamma Ingenieros",
    role: "Desarrollador Junior",
    period: "Dic 2025 - Marzo 2026",
    focus: "Automatizacion, asistentes internos y analisis de informacion.",
    bullets: [
      "Construccion de soluciones internas mediante APIs, flujos en n8n y herramientas de analisis.",
      "Automatizacion de reportes de ciberinteligencia para reducir ejecucion manual.",
      "Desarrollo de asistentes inteligentes para consultar documentos PDF y archivos Excel.",
      "Integracion con bases de datos vectoriales para fortalecer el acceso a informacion estrategica.",
      "Mejora de eficiencia operativa reportada hasta en un 800%.",
    ],
    stack: ["Python", "n8n", "RAG", "APIs", "Vector DB", "Excel", "PDF"],
  },
  {
    company: "Gamma Ingenieros",
    role: "Practicas Empresariales",
    period: "6 meses",
    focus: "APIs, ciberseguridad, observabilidad y automatizacion operativa.",
    bullets: [
      "API full-stack para Netskope con modulos Auth, URL-List + CCI, NPA, Policies y SCIM.",
      "Automatizacion FortiGate por API con auditoria, idempotencia, rate-limit y backoff.",
      "Dashboards en Jupyter usando CSV para analizar eventos de seguridad y patrones anomalos.",
      "Asistente SOC con RAG en n8n, webhooks, sub-flujos y guardrails anti-alucinacion.",
      "Instrumentacion y analisis de observabilidad con Dynatrace.",
    ],
    stack: ["FastAPI", "React", "Vite", "Docker", "Fortinet", "Netskope", "Jupyter", "Dynatrace"],
  },
];
