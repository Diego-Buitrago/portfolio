export interface Project {
  title: string;
  description: string;
  tech: string[];
  url?: string;
  repo?: string;
}

export const projects: Project[] = [
  {
    title: "E-Commerce Platform",
    description:
      "Plataforma de comercio electrónico con carrito de compras, pasarela de pagos y panel de administración.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Stripe"],
    url: "#",
    repo: "#",
  },
  {
    title: "Task Management App",
    description:
      "Aplicación de gestión de tareas con autenticación, roles de usuario y notificaciones en tiempo real.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Socket.io"],
    url: "#",
    repo: "#",
  },
  {
    title: "API REST — Inventory System",
    description:
      "API RESTful para gestión de inventario con documentación Swagger y tests automatizados.",
    tech: ["Node.js", "Express", "PostgreSQL", "Jest", "Swagger"],
    repo: "#",
  },
  {
    title: "Landing Page — SaaS",
    description:
      "Landing page de alta conversión para producto SaaS con animaciones y formulario de contacto.",
    tech: ["Next.js", "Tailwind CSS", "Framer Motion"],
    url: "#",
  },
];
