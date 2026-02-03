import CTA from "@/components/CTA";

export default function Home() {
  return (
    <div className="flex flex-col gap-16 py-12 sm:py-24">
      {/* Hero */}
      <section className="flex flex-col gap-6">
        <p className="text-sm font-medium uppercase tracking-widest text-accent">
          Full Stack Developer
        </p>
        <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
          Hola, soy Diego Buitrago
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-muted">
          Desarrollo aplicaciones web modernas con React, Next.js y Node.js.
          Disponible para oportunidades laborales y proyectos freelance.
        </p>
        <div className="flex flex-wrap gap-4 pt-2">
          <CTA label="Mi experiencia" href="/experience" />
          <CTA label="Contáctame" href="/contact" variant="secondary" />
        </div>
      </section>

      {/* Resumen de servicios */}
      <section className="flex flex-col gap-6">
        <h2 className="text-2xl font-bold tracking-tight">¿Qué puedo hacer por ti?</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-lg border border-border bg-card p-6">
            <h3 className="font-semibold">Desarrollo Web</h3>
            <p className="mt-2 text-sm text-muted">
              Aplicaciones completas con frontend y backend, desde la idea hasta producción.
            </p>
          </div>
          <div className="rounded-lg border border-border bg-card p-6">
            <h3 className="font-semibold">Landing Pages</h3>
            <p className="mt-2 text-sm text-muted">
              Páginas rápidas, responsivas y optimizadas para convertir visitantes en clientes.
            </p>
          </div>
          <div className="rounded-lg border border-border bg-card p-6">
            <h3 className="font-semibold">Consultoría</h3>
            <p className="mt-2 text-sm text-muted">
              Asesoría en arquitectura, mejores prácticas y revisión de código.
            </p>
          </div>
          <div className="rounded-lg border border-border bg-card p-6">
            <h3 className="font-semibold">Soporte</h3>
            <p className="mt-2 text-sm text-muted">
              Mantenimiento continuo, corrección de bugs y mejoras para tu proyecto.
            </p>
          </div>
        </div>
        <CTA label="Ver todos los servicios" href="/services" variant="secondary" />
      </section>

      {/* CTA final */}
      <section className="rounded-lg border border-border bg-card p-8 text-center sm:p-12">
        <h2 className="text-2xl font-bold tracking-tight">
          ¿Tienes un proyecto en mente?
        </h2>
        <p className="mx-auto mt-3 max-w-md text-muted">
          Hablemos sobre cómo puedo ayudarte a convertir tu idea en realidad.
        </p>
        <div className="mt-6">
          <CTA label="Hablemos" href="/contact" />
        </div>
      </section>
    </div>
  );
}
