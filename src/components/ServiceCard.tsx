import type { Service } from "@/data/services";

export default function ServiceCard({ title, description, features }: Service) {
  return (
    <article className="flex flex-col gap-4 rounded-lg border border-border bg-card p-6 transition-colors hover:border-accent/50">
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="text-sm leading-relaxed text-muted">{description}</p>
      <ul className="flex flex-col gap-2">
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-2 text-sm text-muted">
            <span className="mt-1 text-accent">&#x2022;</span>
            {feature}
          </li>
        ))}
      </ul>
    </article>
  );
}
