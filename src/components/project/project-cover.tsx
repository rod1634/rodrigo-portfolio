import Image from "next/image"
import { ProjectIframe } from "./project-iframe"

type Props = {
  src?: string
  alt: string
  slug: string
  iframeSrc?: string
}

export function ProjectCover({ src, alt, slug, iframeSrc }: Props) {
  // Iframe takes priority if set (interactive visualization)
  if (iframeSrc) {
    return <ProjectIframe src={iframeSrc} title={alt} />
  }

  // Real cover image
  if (src) {
    return (
      <div
        className="relative w-full aspect-[16/9] overflow-hidden rounded-lg border my-12"
        style={{ borderColor: "var(--border)" }}
      >
        <Image src={src} alt={alt} fill className="object-cover" />
      </div>
    )
  }

  // Placeholder
  return (
    <div
      className="w-full aspect-[16/9] rounded-lg border my-12 flex items-end p-4"
      style={{
        borderColor: "var(--border)",
        background: "var(--bg-surface)",
        backgroundImage: `linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)`,
        backgroundSize: "40px 40px",
      }}
    >
      <span
        className="font-mono text-[10px] uppercase tracking-[0.08em]"
        style={{ color: "var(--text-tertiary)" }}
      >
        {slug} — cover image
      </span>
    </div>
  )
}
