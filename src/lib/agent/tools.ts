import { tool } from "@langchain/core/tools"
import { z } from "zod"

// These tools are "shape-only" - they don't run server-side logic.
// The agent emits a tool_call describing an action; the API route returns
// it to the client; the client renders an inline action button.
// This pattern matches the "tool-as-UI-affordance" model used in
// portfolio agents that drive frontend actions.

export const showProjectTool = tool(
  async ({ slug }) => {
    return JSON.stringify({ action: "show_project", slug })
  },
  {
    name: "show_project",
    description:
      'Surface a button that opens one of Rodrigo\'s project case studies. Use when the visitor asks about Matteo, Noah, Vera, Ledger, or Redii or wants to see the work. Pass slug as "matteo", "noah", "vera", "ledger", or "redii".',
    schema: z.object({
      slug: z
        .enum(["matteo", "noah", "vera", "ledger", "redii"])
        .describe("The project slug"),
    }),
  }
)

export const downloadCvTool = tool(
  async ({ lang }) => {
    return JSON.stringify({ action: "download_cv", lang })
  },
  {
    name: "download_cv",
    description:
      "Surface a button to download Rodrigo's CV in the chosen language. Use when the visitor explicitly asks for a CV or resume. Match the visitor's language.",
    schema: z.object({
      lang: z.enum(["en", "es"]).describe("Language code"),
    }),
  }
)

export const composeEmailTool = tool(
  async ({ subject, body }) => {
    return JSON.stringify({ action: "compose_email", subject, body })
  },
  {
    name: "compose_email",
    description:
      "Open the visitor's mail client with a pre-filled email to Rodrigo. Use when the visitor signals real intent to reach out about a specific thing. Subject ≤60 chars.",
    schema: z.object({
      subject: z.string().max(120).describe("Email subject line"),
      body: z
        .string()
        .max(2000)
        .describe(
          "Email body - should give Rodrigo context on why this visitor is reaching out"
        ),
    }),
  }
)

export const shareContactTool = tool(
  async () => {
    return JSON.stringify({ action: "share_contact" })
  },
  {
    name: "share_contact",
    description:
      "Surface both LinkedIn and email as contact options. Use when the visitor asks generally how to get in touch and hasn't expressed specific intent.",
    schema: z.object({}),
  }
)

export const agentTools = [
  showProjectTool,
  downloadCvTool,
  composeEmailTool,
  shareContactTool,
]
