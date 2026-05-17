"use client"

import { useEffect, useRef, useState } from "react"
import { useTheme } from "next-themes"

type Props = {
  src: string
  title: string
}

const NATIVE_WIDTH = 720
const NATIVE_HEIGHT = 405

export function ProjectIframePreview({ src, title }: Props) {
  const { resolvedTheme } = useTheme()
  const wrapRef = useRef<HTMLDivElement>(null)
  const [mounted, setMounted] = useState(false)
  const [scale, setScale] = useState(1)

  useEffect(() => setMounted(true), [])

  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const update = () => {
      const w = el.offsetWidth
      setScale(w / NATIVE_WIDTH)
    }
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const themeParam = mounted && resolvedTheme === "dark" ? "void" : "paper"
  const url = `${src}?theme=${themeParam}`

  return (
    <div
      ref={wrapRef}
      className="relative w-full aspect-[16/9] overflow-hidden"
      style={{ background: "var(--bg-surface)" }}
    >
      {mounted && (
        <iframe
          key={themeParam}
          src={url}
          title={title}
          loading="lazy"
          aria-hidden="true"
          tabIndex={-1}
          className="absolute top-0 left-0"
          style={{
            width: `${NATIVE_WIDTH}px`,
            height: `${NATIVE_HEIGHT}px`,
            border: 0,
            transform: `scale(${scale})`,
            transformOrigin: "top left",
            pointerEvents: "none",
            background: "transparent",
          }}
          sandbox="allow-scripts allow-same-origin"
        />
      )}
    </div>
  )
}
