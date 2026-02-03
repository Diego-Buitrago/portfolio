import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 px-6 py-8 text-sm text-muted sm:flex-row sm:justify-between">
        <p>&copy; {new Date().getFullYear()} Diego Buitrago. Todos los derechos reservados.</p>
        <div className="flex gap-6">
          <Link href="/contact" className="transition-colors hover:text-foreground">
            Contacto
          </Link>
          <a
            href="https://www.linkedin.com/in/diego-buitrago-4568241b8/"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/Diego-Buitrago"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
