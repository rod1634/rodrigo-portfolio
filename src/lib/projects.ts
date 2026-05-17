import { Bot, Leaf, Wrench } from "lucide-react"

export type ProjectStatus = "live" | "review" | "building"

export type Project = {
  slug: "noah" | "vera" | "redii"
  status: ProjectStatus
  tags: string[]
  icon: typeof Bot
  liveUrl?: string
  coverImage?: string
  iframeSrc?: string
}

export const projects: Project[] = [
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
    status: "review",
    icon: Leaf,
    tags: ["Next.js", "Vercel", "AI API", "Full-stack", "TypeScript"],
    coverImage: undefined,
    liveUrl: "https://vera-ai-coach.vercel.app/",
    iframeSrc: "/iframes/vera.html",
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
