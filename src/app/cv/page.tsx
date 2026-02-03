import type { Metadata } from "next";
import SectionTitle from "@/components/SectionTitle";

export const metadata: Metadata = {
  title: "CV",
  description: "Currículum vitae de Diego Buitrago — Full Stack Developer.",
};

export default function CVPage() {
  return (
    <div className="py-12">
      <SectionTitle
        title="Currículum Vitae"
        subtitle="Consulta o descarga mi CV actualizado."
      />

      <div className="flex flex-col gap-6">
        <div className="flex flex-wrap gap-4">
          <a
            href="/cv.pdf"
            download
            className="inline-flex items-center justify-center rounded-lg bg-accent px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
          >
            Descargar CV
          </a>
          <a
            href="/cv.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-lg border border-border px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-card"
          >
            Abrir en nueva pestaña
          </a>
        </div>

        <div className="overflow-hidden rounded-lg border border-border">
          <iframe
            src="/cv.pdf"
            title="CV de Diego Buitrago"
            className="h-[80vh] w-full"
          />
        </div>
      </div>
    </div>
  );
}
