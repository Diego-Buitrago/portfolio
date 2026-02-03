import type { Experience } from "@/data/experience";

export default function ExperienceCard({ role, company, period, description, tech }: Experience) {
  return (
    <article className="flex flex-col gap-4 rounded-lg border border-border bg-card p-6 transition-colors hover:border-accent/50">
      <div>
        <h3 className="text-xl font-semibold">{role}</h3>
        <p className="mt-1 text-sm text-muted">
          {company} &middot; {period}
        </p>
      </div>
      <p className="text-sm leading-relaxed text-muted">{description}</p>
      <div className="mt-auto flex flex-wrap gap-2 pt-2">
        {tech.map((t) => (
          <span
            key={t}
            className="rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent"
          >
            {t}
          </span>
        ))}
      </div>
    </article>
  );
}
