/**
 * Draws the pinned scene: a tilted plane with 7 cylinder "pucks" that re-arrange
 * as the page scrolls. Plain TypeScript, no React. `pinned-scene.tsx` owns the
 * layout and calls `createScene` once the DOM exists.
 *
 * How a frame is made:
 *   scroll position -> progress p (0 at the top, 4 at the last chapter)
 *   p -> two neighbouring layouts and an eased blend e between them
 *   blend -> each puck's position, size and color -> isometric projection -> SVG
 *
 * Colors are never hardcoded. Every color is read from the site's CSS variables,
 * once at start and again when the theme class on <html> changes (not per frame).
 */

import {
  PUCK_COUNT,
  SCENE_LAYOUTS,
  type PuckColor,
  type SceneLayout,
} from "./scene-layouts"

const SVG_NS = "http://www.w3.org/2000/svg"

/* Scene geometry, in scene units. The canvas is 640 x 520 and is scaled to fit its host. */
const CENTER_X = 320
const CENTER_Y = 290
const PLANE_HALF = 210
const PLANE_THICKNESS = 12
const GRID_STEP = 42
const GRID_LINES_PER_AXIS = 11
const BASE_ANGLE = (-38 * Math.PI) / 180
const BASE_SQUASH = 0.53

const CANVAS_WIDTH = 640
const CANVAS_HEIGHT = 520

/* Scene size the canvas must fit into, per layout. */
const FIT_DESKTOP = { width: 660, height: 540 }
const FIT_PHONE = { width: 610, height: 380 }

const PHONE_QUERY = "(max-width: 767px)"
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)"

type Rgb = readonly [number, number, number]

type Tokens = {
  puck: Record<PuckColor, Rgb>
  ink: string
  planeTop: string
  planeSideLight: string
  planeSideDark: string
  planeEdge: string
  shade: string
  light: string
  lightRgb: Rgb
  dark: string
}

export type SceneOptions = {
  /** Element the canvas is drawn into. It must be positioned. */
  host: HTMLElement
  /** The element that spans all chapters. Scroll progress is measured against it. */
  track: HTMLElement
  /** One element per chapter, in order. The engine fades and slides them. */
  chapters: HTMLElement[]
  /** Chip text per chapter, indexed by puck. Missing entries hide the chip. */
  labels: readonly (readonly string[])[]
  /** Called when the chapter closest to the viewport changes. */
  onChapterChange?: (index: number) => void
}

export type SceneHandle = {
  destroy: () => void
  /** Scroll so that chapter `index` fills the viewport. */
  scrollToChapter: (index: number) => void
}

/* ─── small helpers ─── */

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value))
const smoothstep = (t: number) => t * t * (3 - 2 * t)
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const mixRgb = (a: Rgb, b: Rgb, t: number): Rgb => [
  lerp(a[0], b[0], t),
  lerp(a[1], b[1], t),
  lerp(a[2], b[2], t),
]
const toCss = (c: Rgb) => `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})`

function parseHex(hex: string): Rgb {
  let h = hex.trim().replace("#", "")
  if (h.length === 3) h = h.split("").map((ch) => ch + ch).join("")
  const n = parseInt(h, 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

function svg<K extends keyof SVGElementTagNameMap>(
  tag: K,
  attrs: Record<string, string | number> = {},
  parent?: Element
): SVGElementTagNameMap[K] {
  const el = document.createElementNS(SVG_NS, tag)
  for (const key in attrs) el.setAttribute(key, String(attrs[key]))
  parent?.appendChild(el)
  return el
}

function readTokens(): Tokens {
  const css = getComputedStyle(document.documentElement)
  const get = (name: string) => css.getPropertyValue(name).trim()
  return {
    puck: {
      neutral: parseHex(get("--scene-neutral")),
      work: parseHex(get("--accent-work")),
      workSoft: parseHex(get("--scene-work-soft")),
      about: parseHex(get("--accent-about")),
      quote: parseHex(get("--accent-quote")),
    },
    ink: get("--text-primary"),
    planeTop: get("--bg-surface"),
    planeSideLight: get("--bg-elevated"),
    planeSideDark: get("--border"),
    planeEdge: get("--border-hover"),
    shade: get("--scene-shade"),
    light: get("--scene-light"),
    lightRgb: parseHex(get("--scene-light")),
    dark: get("--scene-dark"),
  }
}

/* ─── the engine ─── */

export function createScene(options: SceneOptions): SceneHandle {
  const { host, track, chapters, labels, onChapterChange } = options
  const lastChapter = SCENE_LAYOUTS.length - 1

  let tokens = readTokens()
  const phoneQuery = matchMedia(PHONE_QUERY)
  const motionQuery = matchMedia(REDUCED_MOTION_QUERY)

  /* Plane tilt. The pointer nudges `target*`; the current values ease toward them. */
  let angle = BASE_ANGLE
  let squash = BASE_SQUASH
  let targetAngle = angle
  let targetSquash = squash

  /* ─── build the DOM once ─── */

  const canvas = document.createElement("div")
  canvas.className = "scene-canvas"
  // Chip labels repeat what the chapter text already says, so keep them out of the accessibility tree.
  canvas.setAttribute("aria-hidden", "true")
  host.appendChild(canvas)

  const root = svg("svg", { viewBox: `0 0 ${CANVAS_WIDTH} ${CANVAS_HEIGHT}`, "aria-hidden": "true" }, canvas)

  const defs = svg("defs", {}, root)
  const gradient = svg("linearGradient", { id: "scene-cylinder", x1: 0, x2: 1, y1: 0, y2: 0 }, defs)
  const gradientStops = [
    { offset: 0, color: "dark", opacity: 0.3 },
    { offset: 0.28, color: "light", opacity: 0.2 },
    { offset: 0.6, color: "light", opacity: 0 },
    { offset: 1, color: "dark", opacity: 0.34 },
  ] as const
  const stopEls = gradientStops.map((s) =>
    svg("stop", { offset: s.offset, "stop-opacity": s.opacity }, gradient)
  )
  const blurLarge = svg("filter", { id: "scene-blur-large", x: "-30%", y: "-30%", width: "160%", height: "160%" }, defs)
  svg("feGaussianBlur", { stdDeviation: 9 }, blurLarge)
  const blurSmall = svg("filter", { id: "scene-blur-small", x: "-50%", y: "-50%", width: "200%", height: "200%" }, defs)
  svg("feGaussianBlur", { stdDeviation: 3.2 }, blurSmall)

  const planeGroup = svg("g", {}, root)
  const linesGroup = svg("g", {}, root)
  const pucksGroup = svg("g", {}, root)
  const chipLayer = document.createElement("div")
  canvas.appendChild(chipLayer)

  const planeShadow = svg("polygon", { filter: "url(#scene-blur-large)" }, planeGroup)
  const planeSides = Array.from({ length: 4 }, () => svg("polygon", { "stroke-width": 0.6 }, planeGroup))
  const planeTop = svg("polygon", { "stroke-width": 1 }, planeGroup)
  const gridLines = Array.from({ length: GRID_LINES_PER_AXIS * 2 }, () =>
    svg("line", { "stroke-width": 0.8, opacity: 0.55 }, planeGroup)
  )

  const maxLinks = Math.max(...SCENE_LAYOUTS.map((l) => l.links.length))
  const linkLines = Array.from({ length: maxLinks }, () =>
    svg("line", { "stroke-width": 1.4, "stroke-linecap": "round" }, linesGroup)
  )
  const linkDots = Array.from({ length: maxLinks }, () => svg("circle", { r: 3.2 }, linesGroup))

  const pucks = Array.from({ length: PUCK_COUNT }, () => {
    const group = svg("g", {}, pucksGroup)
    const shadow = svg("ellipse", { filter: "url(#scene-blur-small)" }, group)
    const body = svg("path", {}, group)
    const sheen = svg("path", { fill: "url(#scene-cylinder)" }, group)
    const top = svg("ellipse", {}, group)
    const rim = svg("ellipse", { fill: "none", "stroke-width": 1 }, group)
    const pulse = svg("ellipse", { fill: "none", "stroke-width": 2 }, group)
    const chip = document.createElement("div")
    chip.className = "scene-chip"
    chipLayer.appendChild(chip)
    return { group, shadow, body, sheen, top, rim, pulse, chip }
  })

  /* Colors that only change with the theme are applied here, not per frame. */
  function applyTokens() {
    gradientStops.forEach((s, i) => stopEls[i].setAttribute("stop-color", tokens[s.color]))
    planeShadow.setAttribute("fill", tokens.shade)
    planeTop.setAttribute("fill", tokens.planeTop)
    planeTop.setAttribute("stroke", tokens.planeEdge)
    planeSides.forEach((side, i) => {
      side.setAttribute("fill", i % 2 ? tokens.planeSideLight : tokens.planeSideDark)
      side.setAttribute("stroke", tokens.planeEdge)
    })
    gridLines.forEach((line) => line.setAttribute("stroke", tokens.planeEdge))
    linkLines.forEach((line) => line.setAttribute("stroke", tokens.ink))
    linkDots.forEach((dot) => dot.setAttribute("fill", tokens.ink))
    pucks.forEach((p) => {
      p.shadow.setAttribute("fill", tokens.dark)
      p.shadow.setAttribute("fill-opacity", "0.2")
      p.rim.setAttribute("stroke", tokens.light)
      p.rim.setAttribute("stroke-opacity", "0.4")
      p.pulse.setAttribute("stroke", tokens.ink)
    })
  }
  applyTokens()

  /* ─── projection ─── */

  const project = (x: number, y: number): [number, number] => {
    const cos = Math.cos(angle)
    const sin = Math.sin(angle)
    return [CENTER_X + x * cos - y * sin, CENTER_Y + (x * sin + y * cos) * squash]
  }
  const points = (list: [number, number][]) =>
    list.map(([px, py]) => `${px.toFixed(1)},${py.toFixed(1)}`).join(" ")

  /* Set when something other than scroll or time changed (theme, size). Forces one redraw. */
  let needsRedraw = true

  /* ─── sizing ─── */

  function fit() {
    const phone = phoneQuery.matches
    const target = phone ? FIT_PHONE : FIT_DESKTOP
    const scale = Math.min(host.clientWidth / target.width, host.clientHeight / target.height)
    if (!Number.isFinite(scale) || scale <= 0) return
    canvas.style.transform = `translate(-50%,-50%) scale(${scale.toFixed(3)})`
    // Keep chip text readable when the whole scene is scaled down.
    canvas.style.setProperty("--scene-chip-size", `${Math.max(9.5, 10 / scale).toFixed(1)}px`)
  }
  const resizeObserver = new ResizeObserver(() => {
    fit()
    needsRedraw = true
  })
  resizeObserver.observe(host)
  const onPhoneChange = () => {
    fit()
    needsRedraw = true
  }
  phoneQuery.addEventListener("change", onPhoneChange)
  fit()

  /* ─── pointer parallax (mouse only, never with reduced motion) ─── */

  function onPointerMove(event: PointerEvent) {
    if (event.pointerType !== "mouse" || motionQuery.matches) return
    const rect = track.getBoundingClientRect()
    const x = event.clientX / window.innerWidth - 0.5
    const y = (event.clientY - Math.max(0, rect.top)) / window.innerHeight - 0.5
    targetAngle = BASE_ANGLE + (x * 5 * Math.PI) / 180
    targetSquash = BASE_SQUASH + y * 0.04
  }
  track.addEventListener("pointermove", onPointerMove)

  /* ─── theme changes ─── */

  const themeObserver = new MutationObserver(() => {
    tokens = readTokens()
    applyTokens()
    needsRedraw = true
  })
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })

  /* ─── frame ─── */

  let lastDrawOrder = ""
  let lastSignature = ""
  let lastReportedChapter = -1
  const chapterStyle = chapters.map(() => ({ opacity: "", transform: "" }))

  function drawPlane() {
    const corners = (
      [[-PLANE_HALF, -PLANE_HALF], [PLANE_HALF, -PLANE_HALF], [PLANE_HALF, PLANE_HALF], [-PLANE_HALF, PLANE_HALF]] as const
    ).map(([x, y]) => project(x, y))

    planeShadow.setAttribute("points", points(corners.map(([x, y]) => [x, y + PLANE_THICKNESS + 16])))
    planeSides.forEach((side, i) => {
      const a = corners[i]
      const b = corners[(i + 1) % 4]
      side.setAttribute("points", points([a, b, [b[0], b[1] + PLANE_THICKNESS], [a[0], a[1] + PLANE_THICKNESS]]))
    })
    planeTop.setAttribute("points", points(corners))

    let g = 0
    for (let n = -5; n <= 5; n++) {
      const v = n * GRID_STEP
      const [a, b] = [project(v, -PLANE_HALF), project(v, PLANE_HALF)]
      const [c, d] = [project(-PLANE_HALF, v), project(PLANE_HALF, v)]
      const lineA = gridLines[g++]
      const lineB = gridLines[g++]
      lineA.setAttribute("x1", String(a[0])); lineA.setAttribute("y1", String(a[1]))
      lineA.setAttribute("x2", String(b[0])); lineA.setAttribute("y2", String(b[1]))
      lineB.setAttribute("x1", String(c[0])); lineB.setAttribute("y1", String(c[1]))
      lineB.setAttribute("x2", String(d[0])); lineB.setAttribute("y2", String(d[1]))
    }
  }

  function setChapterStyle(i: number, p: number, reduceMotion: boolean) {
    const distance = p - i
    const opacity = clamp(1 - Math.abs(distance) * 1.7).toFixed(3)
    const transform = reduceMotion ? "" : `translateY(${(-distance * 36).toFixed(1)}px)`
    const cached = chapterStyle[i]
    if (cached.opacity === opacity && cached.transform === transform) return
    cached.opacity = opacity
    cached.transform = transform
    chapters[i].style.opacity = opacity
    chapters[i].style.transform = transform
  }

  function frame(time: number) {
    const seconds = time / 1000
    const reduceMotion = motionQuery.matches
    angle += (targetAngle - angle) * 0.08
    squash += (targetSquash - squash) * 0.08

    /* progress: how many chapters the track has been scrolled past */
    const chapterHeight = chapters[0].offsetHeight || window.innerHeight
    const p = clamp(-track.getBoundingClientRect().top / chapterHeight, 0, lastChapter)
    const from = Math.min(lastChapter - 1, Math.floor(p))
    const to = from + 1
    const blendRaw = smoothstep(clamp((p - from - 0.15) / 0.7))
    // With reduced motion the scene jumps between layouts instead of gliding.
    const blend = reduceMotion ? Math.round(blendRaw) : blendRaw
    const layoutA: SceneLayout = SCENE_LAYOUTS[from]
    const layoutB: SceneLayout = SCENE_LAYOUTS[to]

    /* Nothing moved, nothing animates: skip the redraw. */
    const pulseWeightNow = lerp(layoutA.pulse ? 1 : 0, layoutB.pulse ? 1 : 0, blend)
    // Only the layout(s) actually showing count: at blend 0 the next layout is invisible.
    const showsLinks = (blend < 1 && layoutA.links.length > 0) || (blend > 0 && layoutB.links.length > 0)
    const animated = !reduceMotion && (showsLinks || pulseWeightNow > 0.02)
    const signature = `${reduceMotion ? "r" : "m"}|${p.toFixed(4)}|${angle.toFixed(4)}|${squash.toFixed(4)}|${animated ? Math.floor(seconds * 60) : 0}`
    if (!needsRedraw && signature === lastSignature) return
    needsRedraw = false
    lastSignature = signature

    drawPlane()

    /* interpolate every puck between the two layouts */
    const current = Array.from({ length: PUCK_COUNT }, (_, n) => {
      const a = layoutA.pucks[n]
      const b = layoutB.pucks[n]
      const nearest = blend < 0.5 ? from : to
      return {
        x: lerp(a.x, b.x, blend),
        y: lerp(a.y, b.y, blend),
        height: lerp(a.height, b.height, blend),
        radius: lerp(a.radius, b.radius, blend),
        color: mixRgb(tokens.puck[a.color], tokens.puck[b.color], blend),
        label: labels[nearest]?.[n] ?? "",
        // The label fades out before the pucks move, and the next one fades in after.
        labelOpacity: blend < 0.5 ? clamp(1 - blend * 2.4) : clamp(blend * 2.4 - 1.4),
      }
    })

    /* draw back to front so near pucks cover far ones */
    const order = current
      .map((puck, i) => [i, project(puck.x, puck.y)[1]] as const)
      .sort((a, b) => a[1] - b[1])
      .map(([i]) => i)
    const orderKey = order.join("")
    if (orderKey !== lastDrawOrder) {
      order.forEach((i) => pucksGroup.appendChild(pucks[i].group))
      lastDrawOrder = orderKey
    }

    const phone = phoneQuery.matches
    const pulseWeight = pulseWeightNow
    const pulseCount = layoutA.pulse || layoutB.pulse || 1
    const pulsing = reduceMotion ? 0 : Math.floor(seconds * 1.1) % pulseCount

    current.forEach((puck, i) => {
      const el = pucks[i]
      const [x, y] = project(puck.x, puck.y)
      const radius = Math.max(0, puck.radius)
      const height = Math.max(0, puck.height)
      const radiusY = radius * squash
      const visible = radius > 0.6
      el.group.style.display = visible ? "" : "none"
      // On phones only the tall pucks keep a chip, so labels do not collide.
      el.chip.style.display = visible && (!phone || height >= 44) ? "" : "none"
      if (!visible) return

      const base = toCss(puck.color)
      const bodyPath = `M${x - radius},${y - height} V${y} A${radius},${radiusY} 0 0 0 ${x + radius},${y} V${y - height} Z`
      el.shadow.setAttribute("cx", String(x + 4)); el.shadow.setAttribute("cy", String(y + 3))
      el.shadow.setAttribute("rx", String(radius * 1.25)); el.shadow.setAttribute("ry", String(radiusY * 1.25))
      el.body.setAttribute("d", bodyPath); el.body.setAttribute("fill", base)
      el.sheen.setAttribute("d", bodyPath)
      for (const ellipse of [el.top, el.rim]) {
        ellipse.setAttribute("cx", String(x)); ellipse.setAttribute("cy", String(y - height))
        ellipse.setAttribute("rx", String(radius)); ellipse.setAttribute("ry", String(radiusY))
      }
      el.top.setAttribute("fill", toCss(mixRgb(puck.color, tokens.lightRgb, 0.2)))

      const isPulsing = i === pulsing && pulseWeight > 0.02
      const wobble = reduceMotion ? 0 : Math.sin(seconds * 6) * 1.5
      el.pulse.setAttribute("cx", String(x)); el.pulse.setAttribute("cy", String(y - height))
      el.pulse.setAttribute("rx", String(radius + 5 + wobble)); el.pulse.setAttribute("ry", String((radius + 5) * squash))
      el.pulse.setAttribute("opacity", String(isPulsing ? pulseWeight : 0))

      el.chip.textContent = puck.label
      el.chip.style.left = `${x}px`
      el.chip.style.top = `${y - height - radiusY - 8}px`
      el.chip.style.opacity = puck.label ? String(puck.labelOpacity) : "0"
    })

    /* links, and a dot travelling along each */
    for (let k = 0; k < maxLinks; k++) {
      const linkA = layoutA.links[k]
      const linkB = layoutB.links[k]
      const line = linkLines[k]
      const dot = linkDots[k]
      const opacity = lerp(linkA ? 1 : 0, linkB ? 1 : 0, blend)
      if (opacity < 0.01 || (!linkA && !linkB)) {
        line.setAttribute("opacity", "0")
        dot.setAttribute("opacity", "0")
        continue
      }
      const ends = (link: typeof linkA) =>
        link ? [project(current[link[0]].x, current[link[0]].y), project(current[link[1]].x, current[link[1]].y)] : null
      const a = ends(linkA)
      const b = ends(linkB)
      const start = a && b ? [lerp(a[0][0], b[0][0], blend), lerp(a[0][1], b[0][1], blend)] : (a ?? b)![0]
      const end = a && b ? [lerp(a[1][0], b[1][0], blend), lerp(a[1][1], b[1][1], blend)] : (a ?? b)![1]
      line.setAttribute("x1", String(start[0])); line.setAttribute("y1", String(start[1]))
      line.setAttribute("x2", String(end[0])); line.setAttribute("y2", String(end[1]))
      line.setAttribute("opacity", String(opacity * 0.5))
      const t = reduceMotion ? 0.5 : (seconds * 0.4 + k * 0.21) % 1
      dot.setAttribute("cx", String(lerp(start[0], end[0], t)))
      dot.setAttribute("cy", String(lerp(start[1], end[1], t) - 2))
      dot.setAttribute("opacity", String(opacity))
    }

    /* chapter text fades and slides with the scroll */
    chapters.forEach((_, i) => setChapterStyle(i, p, reduceMotion))
    const nearestChapter = Math.round(p)
    if (nearestChapter !== lastReportedChapter) {
      lastReportedChapter = nearestChapter
      onChapterChange?.(nearestChapter)
    }
  }

  /* ─── run loop: only while the scene is on screen and the tab is visible ─── */

  let rafId = 0
  let onScreen = true
  const loop = (time: number) => {
    frame(time)
    rafId = requestAnimationFrame(loop)
  }
  const sync = () => {
    const shouldRun = onScreen && !document.hidden
    if (shouldRun && !rafId) rafId = requestAnimationFrame(loop)
    if (!shouldRun && rafId) {
      cancelAnimationFrame(rafId)
      rafId = 0
    }
  }
  const visibilityObserver = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting
    sync()
  })
  visibilityObserver.observe(track)
  document.addEventListener("visibilitychange", sync)
  sync()

  return {
    scrollToChapter(index) {
      const chapterHeight = chapters[0].offsetHeight || window.innerHeight
      const top = track.getBoundingClientRect().top + window.scrollY + index * chapterHeight
      window.scrollTo({ top, behavior: motionQuery.matches ? "auto" : "smooth" })
    },
    destroy() {
      if (rafId) cancelAnimationFrame(rafId)
      resizeObserver.disconnect()
      visibilityObserver.disconnect()
      themeObserver.disconnect()
      phoneQuery.removeEventListener("change", onPhoneChange)
      document.removeEventListener("visibilitychange", sync)
      track.removeEventListener("pointermove", onPointerMove)
      canvas.remove()
      chapters.forEach((chapter) => {
        chapter.style.opacity = ""
        chapter.style.transform = ""
      })
    },
  }
}
