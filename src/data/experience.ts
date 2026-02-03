export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string;
  tech: string[];
}

export const experience: Experience[] = [
  {
    role: "Full Stack Developer",
    company: "Empresa de exportación de aguacate",
    period: "2025 — 2026",
    description:
      "Desarrollo y mantenimiento de aplicación web empresarial. Implementación de nuevas funcionalidades, optimización de rendimiento y colaboración en equipo con metodologías ágiles.",
    tech: ["React", "TypeScript", "Node.js", "GraphQL", "SQL Server"],
  },
  {
    role: "Desarrollador Web",
    company: "Empresa de tecnología",
    period: "2021 — 2024",
    description:
      "Desarrollo de sitios web y landing pages para clientes de diversos sectores. Maquetación y entrega en plazos cortos.",
    tech: ["JavaScript", "HTML", "CSS", "React", "Node.js", "MySQL"],
  },
];
