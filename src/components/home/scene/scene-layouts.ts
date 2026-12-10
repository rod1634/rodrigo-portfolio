/**
 * The pinned scene is one set of 7 pucks that re-arranges itself for each chapter.
 * This file is the data only: where each puck stands, and which pucks are linked.
 *
 *   chapter 0  hero     loose, unconnected agents
 *   chapter 1  matteo   captures -> note -> graph -> dream cycle -> you decide
 *   chapter 2  noah     one supervisor, four specialists
 *   chapter 3  vera     a six-step state machine in a ring
 *   chapter 4  ledger   three inputs -> one engine -> two front doors
 *
 * The slugs match `projects.ts` and the keys under `scene.*` in the messages.
 */

/** Theme colors a puck can take. The engine resolves each one from a CSS variable. */
export type PuckColor = "neutral" | "work" | "workSoft" | "about" | "quote"

export type Puck = {
  /** Position on the plane (plane units, before the isometric projection). */
  x: number
  y: number
  /** Cylinder height and radius, in the same units. A radius of 0 hides the puck. */
  height: number
  radius: number
  color: PuckColor
}

/** A line between two pucks, by index. */
export type Link = readonly [from: number, to: number]

export type SceneLayout = {
  pucks: readonly Puck[]
  links: readonly Link[]
  /** How many pucks (from index 0) take turns pulsing, like a state machine stepping. 0 for none. */
  pulse: number
}

/** Project chapters, in scene order. This order decides which layout each project gets. */
export const SCENE_PROJECTS = ["matteo", "noah", "vera", "ledger"] as const
export const SCENE_CHAPTERS = ["hero", ...SCENE_PROJECTS] as const
export type SceneChapter = (typeof SCENE_CHAPTERS)[number]

export const PUCK_COUNT = 7

/* The projection the engine draws with (see scene-engine.ts). Screen-space helper below
   inverts it, so a layout can be written as "X pixels right, Y pixels down" and still
   read left to right on screen. */
const BASE_ANGLE = (-38 * Math.PI) / 180
const BASE_SQUASH = 0.53

function onScreen(
  screenX: number,
  screenY: number,
  height: number,
  radius: number,
  color: PuckColor
): Puck {
  const planeY = screenY / BASE_SQUASH
  return {
    x: screenX * Math.cos(BASE_ANGLE) + planeY * Math.sin(BASE_ANGLE),
    y: -screenX * Math.sin(BASE_ANGLE) + planeY * Math.cos(BASE_ANGLE),
    height,
    radius,
    color,
  }
}

const hidden: Puck = { x: 0, y: 0, height: 0, radius: 0, color: "work" }

const VERA_STEPS = 6
const veraRing: Puck[] = Array.from({ length: VERA_STEPS }, (_, i) => {
  const angle = ((i * 360) / VERA_STEPS - 90) * (Math.PI / 180)
  return {
    x: 135 * Math.cos(angle),
    y: 135 * Math.sin(angle),
    height: 34,
    radius: 18,
    color: "about",
  }
})

export const SCENE_LAYOUTS: readonly SceneLayout[] = [
  // hero: loose, unconnected
  {
    pucks: [
      { x: -120, y: -90, height: 14, radius: 18, color: "neutral" },
      { x: 100, y: -120, height: 22, radius: 16, color: "neutral" },
      { x: 140, y: 30, height: 10, radius: 20, color: "neutral" },
      { x: -40, y: 100, height: 26, radius: 16, color: "neutral" },
      { x: -150, y: 60, height: 12, radius: 15, color: "neutral" },
      { x: 20, y: -20, height: 18, radius: 18, color: "neutral" },
      { x: 90, y: 120, height: 8, radius: 14, color: "neutral" },
    ],
    links: [],
    pulse: 0,
  },
  // matteo: three captures feed a note, the note joins the graph, the graph feeds the dream cycle
  {
    pucks: [
      onScreen(-200, -34, 18, 15, "about"),
      onScreen(-158, -6, 18, 15, "about"),
      onScreen(-116, 22, 18, 15, "about"),
      onScreen(-45, -6, 28, 17, "workSoft"),
      onScreen(32, -6, 66, 28, "work"),
      onScreen(108, -6, 32, 18, "workSoft"),
      onScreen(180, -6, 22, 17, "quote"),
    ],
    links: [[0, 3], [1, 3], [2, 3], [3, 4], [4, 5], [5, 6]],
    pulse: 0,
  },
  // noah: hub and spoke
  {
    pucks: [
      { x: 0, y: 0, height: 72, radius: 30, color: "work" },
      { x: -135, y: -85, height: 30, radius: 19, color: "workSoft" },
      onScreen(118, -62, 30, 19, "workSoft"),
      { x: 150, y: 75, height: 30, radius: 19, color: "workSoft" },
      { x: -120, y: 100, height: 30, radius: 19, color: "workSoft" },
      hidden,
      hidden,
    ],
    links: [[0, 1], [0, 2], [0, 3], [0, 4]],
    pulse: 0,
  },
  // vera: state machine ring, one extra puck in the middle
  {
    pucks: [...veraRing, { x: 0, y: 0, height: 14, radius: 13, color: "about" }],
    links: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0]],
    pulse: VERA_STEPS,
  },
  // ledger: three inputs, one engine, two front doors and a digest
  {
    pucks: [
      onScreen(-200, -34, 18, 15, "about"),
      onScreen(-158, -6, 18, 15, "about"),
      onScreen(-116, 22, 18, 15, "about"),
      onScreen(-30, -6, 64, 28, "work"),
      onScreen(90, -52, 24, 17, "workSoft"),
      onScreen(160, -22, 32, 18, "workSoft"),
      onScreen(120, 62, 28, 17, "quote"),
    ],
    links: [[0, 3], [1, 3], [2, 3], [3, 4], [3, 5], [3, 6]],
    pulse: 0,
  },
]
