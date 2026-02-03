import type { Metadata } from "next";
import SectionTitle from "@/components/SectionTitle";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Ponte en contacto conmigo por WhatsApp, email o LinkedIn — Diego Buitrago.",
};

const contactLinks = [
  {
    label: "WhatsApp",
    description: "Respuesta rápida, ideal para consultas iniciales.",
    href: "https://wa.me/573003943986",
    cta: "Enviar mensaje",
  },
  {
    label: "Email",
    description: "Para propuestas formales o envío de documentación.",
    href: "mailto:die.ar.90@gmail.com",
    cta: "Enviar email",
  },
  {
    label: "LinkedIn",
    description: "Conectemos profesionalmente.",
    href: "https://www.linkedin.com/in/diego-buitrago-4568241b8/",
    cta: "Ver perfil",
  },
];

export default function ContactPage() {
  return (
    <div className="py-12">
      <SectionTitle
        title="Contacto"
        subtitle="Elige el canal que prefieras. Respondo lo antes posible."
      />
      <div className="grid gap-6 sm:grid-cols-3">
        {contactLinks.map(({ label, description, href, cta }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col gap-3 rounded-lg border border-border bg-card p-6 transition-colors hover:border-accent/50"
          >
            <h3 className="text-lg font-semibold">{label}</h3>
            <p className="text-sm text-muted">{description}</p>
            <span className="mt-auto pt-2 text-sm font-medium text-accent">
              {cta} &rarr;
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
