import type { Project } from "@/domain/portfolio/types";

export const projects: Project[] = [
  {
    title: "API full-stack Netskope",
    context:
      "Operacion interna necesitaba consultar y administrar capacidades del tenant Netskope sin depender de tareas manuales dispersas.",
    built:
      "API con FastAPI y frontend React/Vite para Auth, URL-List + CCI, NPA, Policies en tiempo real y SCIM, documentada con Swagger y desplegada para uso interno.",
    impact:
      "Centralizo flujos de consulta y operacion autenticada, reduciendo pasos repetitivos y mejorando trazabilidad tecnica.",
    stack: ["FastAPI", "React", "Vite", "Docker", "Swagger", "Netskope"],
    status: "Produccion interna",
  },
  {
    title: "Automatizacion de reportes de ciberinteligencia",
    context:
      "La operacion necesitaba enviar reportes periodicos de ciberinteligencia a una base amplia de clientes sin depender de preparacion manual repetitiva.",
    built:
      "Flujo automatizado con n8n y Looker Studio para generar, organizar y enviar reportes masivos cada 15 dias a mas de 40 clientes.",
    impact:
      "Redujo de forma importante el trabajo manual del equipo y aumento la eficiencia operativa hasta en un 800%.",
    stack: ["n8n", "Looker Studio", "Automatizacion", "Reportes", "Email"],
    status: "Produccion interna",
  },
  {
    title: "Automatizacion FortiGate",
    context:
      "El registro de FQDN, direcciones IPv4 y grupos exigia consistencia, control de errores y menor intervencion manual.",
    built:
      "Servicio para resolver FQDN a IPv4 en paralelo y registrar Address /32 y Address Groups por API, con auditoria e idempotencia.",
    impact:
      "Disminuyo trabajo repetitivo y redujo riesgo operativo mediante backoff, rate-limit y trazabilidad.",
    stack: ["Python", "FortiGate API", "Automatizacion", "Auditoria"],
    status: "Produccion interna",
  },
  {
    title: "Asistente SOC con RAG en n8n",
    context:
      "Analistas necesitaban consultar informacion de malware, TTPs, hashes y SIEM sin perder contexto entre herramientas.",
    built:
      "Flujos en n8n con webhooks, sub-flujos, sanitizacion, control de errores, logica tipo ReAct y guardrails anti-alucinacion.",
    impact:
      "Mejoro el acceso a informacion operativa y dejo un flujo mas controlado para consultas internas de seguridad.",
    stack: ["n8n", "RAG", "Webhooks", "SIEM", "Fetch API"],
    status: "Prototipo funcional",
  },
  {
    title: "Dashboards de seguridad en Jupyter",
    context:
      "Eventos de seguridad y administracion llegaban en CSV y requerian lectura rapida para detectar actividad inusual.",
    built:
      "Suite de notebooks interactivos para detectar patrones anomalos fuera de horario laboral, conexiones directas no autorizadas y actividad sospechosa.",
    impact:
      "Acelero el analisis exploratorio y facilito conversaciones tecnicas con evidencia visible.",
    stack: ["Python", "Jupyter", "CSV", "Power BI", "Analisis"],
    status: "Prototipo funcional",
  },
  {
    title: "Document Generator / GDD",
    context:
      "Procesos de documentos electronicos requieren estabilidad, alineacion regulatoria y evolucion constante segun negocio.",
    built:
      "Soporte, mantenimiento y evolucion del componente Document Generator dentro de una linea de negocio de documentos electronicos.",
    impact:
      "Aporta continuidad operativa, cumplimiento y mejoras incrementales sobre un componente critico.",
    stack: ["GDD", "Document Generator", "Documentos electronicos", "Regulatorio"],
    status: "Mantenimiento y evolucion",
  },
  {
    title: "SAFAD",
    context:
      "Proyecto academico para apoyar formacion y acompanamiento en el deporte mediante una solucion web.",
    built:
      "Software de apoyo con version inicial desarrollada en .NET y SQL Server durante seis meses.",
    impact:
      "Convirtio necesidades de seguimiento deportivo en un sistema estructurado con persistencia de datos.",
    stack: [".NET", "SQL Server", "Web"],
    status: "Proyecto academico",
  },
];
