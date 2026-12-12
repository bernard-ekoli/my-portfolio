import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Projects } from "@/components/projects"
import { Contact } from "@/components/contact"
import { Navigation } from "@/components/navigation"
import { Expertise } from "@/components/sections/expertise"
import { Experience } from "@/components/sections/experience"
import { ResumeCentre } from "@/components/sections/resume-centre"
import { PortfolioStructuredData } from "@/components/seo/structured-data"

export default function Home() {
  return (
    <>
      <Navigation />
      <main id="main-content" className="min-h-screen bg-background">
        <PortfolioStructuredData />
        <Hero />
        <Projects />
        <Expertise />
        <Experience />
        <About />
        <ResumeCentre />
        <Contact />
      </main>
    </>
  )
}
