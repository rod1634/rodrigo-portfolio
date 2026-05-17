"use client"

import { useEffect, useRef, useState } from "react"
import { useTheme } from "next-themes"

type Props = {
  src: string
  title: string
}

const NATIVE_WIDTH = 720
const NATIVE_HEIGHT = 405

export function ProjectIframe({ src, title }: Props) {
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
      className="relative w-full aspect-[16/9] overflow-hidden rounded-lg border my-12"
      style={{
        borderColor: "var(--border)",
        background: "var(--bg-surface)",
      }}
    >
      {mounted && (
        <iframe
          key={themeParam}
          src={url}
          title={title}
          loading="lazy"
          className="absolute top-0 left-0"
          style={{
            width: `${NATIVE_WIDTH}px`,
            height: `${NATIVE_HEIGHT}px`,
            border: 0,
            transform: `scale(${scale})`,
            transformOrigin: "top left",
            background: "transparent",
          }}
          sandbox="allow-scripts allow-same-origin"
        />
      )}
    </div>
  )
}
