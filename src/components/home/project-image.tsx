import Image from "next/image"
import { ProjectIframePreview } from "./project-iframe-preview"

type Props = {
  src?: string
  alt: string
  slug: string
  iframeSrc?: string
}

export function ProjectImage({ src, alt, slug, iframeSrc }: Props) {
  if (iframeSrc) {
    return <ProjectIframePreview src={iframeSrc} title={alt} />
  }

  if (src) {
    return (
      <div className="relative w-full aspect-[16/9] overflow-hidden">
        <Image src={src} alt={alt} fill className="object-cover" />
      </div>
    )
  }

  return (
    <div
      className="w-full aspect-[16/9] flex items-end p-4"
      style={{ background: "var(--bg-surface)" }}
    >
      <span
        className="font-mono text-[10px] uppercase tracking-widest"
        style={{ color: "var(--text-tertiary)" }}
      >
        {slug}
      </span>
    </div>
  )
}
