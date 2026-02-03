import Link from "next/link";

interface CTAProps {
  label: string;
  href: string;
  variant?: "primary" | "secondary";
}

export default function CTA({ label, href, variant = "primary" }: CTAProps) {
  const base = "inline-flex items-center justify-center rounded-lg px-6 py-3 text-sm font-medium transition-colors";
  const styles =
    variant === "primary"
      ? "bg-accent text-white hover:bg-accent-hover"
      : "border border-border text-foreground hover:bg-card";

  return (
    <Link href={href} className={`${base} ${styles}`}>
      {label}
    </Link>
  );
}
