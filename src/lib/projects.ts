import { Bot, Leaf, Wrench, Brain, Landmark } from "lucide-react"

export type ProjectStatus = "live" | "review" | "building"

export type Project = {
  slug: "matteo" | "noah" | "vera" | "ledger" | "redii"
  status: ProjectStatus
  tags: string[]
  icon: typeof Bot
  liveUrl?: string
  coverImage?: string
  iframeSrc?: string
}

export const projects: Project[] = [
  {
    slug: "matteo",
    status: "live",
    icon: Brain,
    tags: ["LangGraph", "Next.js", "Supabase", "Multi-agent", "TypeScript"],
    liveUrl: "https://brain.rodrigomatteo.com",
    coverImage: undefined,
    iframeSrc: "/iframes/matteo.html",
  },
  {
    slug: "noah",
    status: "live",
    icon: Bot,
    tags: ["LangGraph", "Multi-agent", "Python", "RAG", "LangChain"],
    liveUrl: undefined,
    coverImage: undefined,
    iframeSrc: "/iframes/noah.html",
  },
  {
    slug: "vera",
    status: "live",
    icon: Leaf,
    tags: ["Next.js", "Vercel", "AI API", "Full-stack", "TypeScript"],
    coverImage: undefined,
    liveUrl: "https://apps.apple.com/us/app/v%C4%93ra/id6770655147",
    iframeSrc: "/iframes/vera.html",
  },
  {
    slug: "ledger",
    status: "live",
    icon: Landmark,
    tags: ["MCP", "Next.js", "Supabase", "Hono", "TypeScript"],
    liveUrl: "https://ledger.rodrigomatteo.com",
    coverImage: undefined,
    iframeSrc: "/iframes/ledger.html",
  },
  {
    slug: "redii",
    status: "building",
    icon: Wrench,
    tags: ["Next.js", "AI Agents", "TypeScript"],
    coverImage: undefined,
    iframeSrc: "/iframes/redii.html",
  },
]

export const statusBadgeClass: Record<ProjectStatus, string> = {
  live: "badge-live",
  review: "badge-review",
  building: "badge-building",
}
