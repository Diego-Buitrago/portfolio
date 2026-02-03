import type { Metadata } from "next";
import SectionTitle from "@/components/SectionTitle";
import ExperienceCard from "@/components/ExperienceCard";
import { experience } from "@/data/experience";

export const metadata: Metadata = {
  title: "Experiencia",
  description: "Experiencia profesional como desarrollador web — Diego Buitrago.",
};

export default function ExperiencePage() {
  return (
    <div className="py-12">
      <SectionTitle
        title="Experiencia"
        subtitle="Mi trayectoria profesional como desarrollador."
      />
      <div className="grid gap-6">
        {experience.map((exp) => (
          <ExperienceCard key={`${exp.company}-${exp.period}`} {...exp} />
        ))}
      </div>
    </div>
  );
}
