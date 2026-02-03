import type { Metadata } from "next";
import SectionTitle from "@/components/SectionTitle";
import ServiceCard from "@/components/ServiceCard";
import CTA from "@/components/CTA";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Servicios",
  description:
    "Servicios de desarrollo web, consultoría y soporte técnico — Diego Buitrago.",
};

export default function ServicesPage() {
  return (
    <div className="py-12">
      <SectionTitle
        title="Servicios"
        subtitle="Soluciones adaptadas a las necesidades de tu negocio."
      />
      <div className="grid gap-6 sm:grid-cols-2">
        {services.map((service) => (
          <ServiceCard key={service.title} {...service} />
        ))}
      </div>
      <div className="mt-12 text-center">
        <p className="mb-4 text-muted">
          ¿Necesitas algo diferente? Hablemos sobre tu proyecto.
        </p>
        <CTA label="Contactar" href="/contact" />
      </div>
    </div>
  );
}
