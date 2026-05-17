import { Hero } from "@/components/home/hero"
import { Projects } from "@/components/home/projects"
import { About } from "@/components/home/about"
import { Testimonial } from "@/components/home/testimonial"

type Props = { params: Promise<{ locale: string }> }

export default async function HomePage({ params }: Props) {
  const { locale } = await params

  return (
    <>
      <Hero />
      <Projects locale={locale} />
      <About />
      <Testimonial locale={locale} />
    </>
  )
}
