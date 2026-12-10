import { PERSON } from "@/lib/seo"

/** Inline link to the current employer, used by rich-text translations (`<a>Ampersand</a>`). */
export function EmployerLink({ children }: { children: React.ReactNode }) {
  return (
    <a
      href={PERSON.employer.url}
      target="_blank"
      rel="noopener noreferrer"
      className="underline underline-offset-2 decoration-[var(--border-hover)] transition-colors hover:text-[var(--text-primary)]"
    >
      {children}
    </a>
  )
}
