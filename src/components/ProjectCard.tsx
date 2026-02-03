import type { Project } from "@/data/projects";

export default function ProjectCard({ title, description, tech, url, repo }: Project) {
  return (
    <article className="flex flex-col gap-4 rounded-lg border border-border bg-card p-6 transition-colors hover:border-accent/50">
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="text-sm leading-relaxed text-muted">{description}</p>
      <div className="flex flex-wrap gap-2">
        {tech.map((t) => (
          <span
            key={t}
            className="rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent"
          >
            {t}
          </span>
        ))}
      </div>
      <div className="mt-auto flex gap-4 pt-2">
        {url && (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-accent transition-colors hover:text-accent-hover"
          >
            Ver proyecto &rarr;
          </a>
        )}
        {repo && (
          <a
            href={repo}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-muted transition-colors hover:text-foreground"
          >
            Código fuente
          </a>
        )}
      </div>
    </article>
  );
}
