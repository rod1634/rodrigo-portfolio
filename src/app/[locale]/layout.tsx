import { NextIntlClientProvider, hasLocale } from "next-intl"
import { getMessages } from "next-intl/server"
import { notFound } from "next/navigation"
import { routing } from "@/i18n/routing"
import { ThemeProvider } from "@/components/theme-provider"
import { Nav } from "@/components/layout/nav"
import { Footer } from "@/components/layout/footer"
import { AgentFab } from "@/components/home/agent-fab"

type Props = {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params

  if (!hasLocale(routing.locales, locale)) {
    notFound()
  }

  const messages = await getMessages()

  return (
    <NextIntlClientProvider messages={messages}>
      <ThemeProvider>
        <div className="relative min-h-screen flex flex-col" style={{ background: "var(--bg)", color: "var(--text-primary)" }}>
          <Nav locale={locale} />
          <main className="flex-1">{children}</main>
          <Footer />
          <AgentFab />
        </div>
      </ThemeProvider>
    </NextIntlClientProvider>
  )
}
