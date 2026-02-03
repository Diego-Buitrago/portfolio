export interface Service {
  title: string;
  description: string;
  features: string[];
}

export const services: Service[] = [
  {
    title: "Desarrollo Web Full Stack",
    description:
      "Aplicaciones web modernas y escalables con React, Next.js y Node.js.",
    features: [
      "Single Page Applications (SPA)",
      "Server Side Rendering (SSR)",
      "APIs RESTful",
      "Bases de datos SQL y NoSQL",
    ],
  },
  {
    title: "Landing Pages",
    description:
      "Páginas de aterrizaje optimizadas para conversión, rápidas y responsivas.",
    features: [
      "Diseño responsive",
      "Optimización SEO",
      "Alta velocidad de carga",
      "Integración con formularios",
    ],
  },
  {
    title: "Consultoría Técnica",
    description:
      "Asesoría en arquitectura de software, mejores prácticas y revisión de código.",
    features: [
      "Revisión de arquitectura",
      "Code review",
      "Optimización de rendimiento",
      "Migración de tecnologías",
    ],
  },
  {
    title: "Mantenimiento y Soporte",
    description:
      "Soporte continuo, corrección de bugs y mejoras incrementales para tu proyecto.",
    features: [
      "Corrección de errores",
      "Actualizaciones de dependencias",
      "Nuevas funcionalidades",
      "Monitoreo y alertas",
    ],
  },
];
