import { Button } from "@/components/ui/button"
import Image from "next/image"
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react"

export function Hero() {
  return (
    <section id="home" className="section-space flex min-h-[calc(100svh-var(--header-height))] items-center justify-center">
      <div className="site-container py-8">
        <div className="space-y-8 text-center">
          {/* Profile Image */}
          <div className="relative mx-auto w-48 h-48 rounded-full overflow-hidden border-4 border-primary/20">
            <Image
              src="/developer-image.png"
              alt="Bernard Edet Ekoli"
              width={192}
              height={192}
              priority
              sizes="192px"
              className="w-full h-full object-cover scale-150 object-[center_20%] brightness-95 contrast-105"
            />
          </div>

          {/* Main Content */}
          <div className="space-y-6">
            <h1 className="text-[clamp(2.5rem,7vw,4.5rem)] font-bold leading-[1.05] tracking-tight text-foreground">
              Bernard Edet Ekoli
            </h1>

            <p className="text-xl font-semibold text-primary sm:text-2xl">
              Full-Stack Software Engineer
            </p>

            <p className="mx-auto max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              I build and ship production web applications with React, Next.js, TypeScript, Node.js, and modern databases. I&apos;m currently expanding into AI application engineering, building LLM-powered features and RAG systems.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button size="lg" asChild className="font-medium">
              <a href="#projects">View My Work</a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="#contact">Get In Touch</a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="/Bernard_Ekoli_CV.pdf" download>
                Download CV
              </a>
            </Button>
          </div>

          {/* Social Links */}
          <div className="flex justify-center space-x-6">
            <Button variant="ghost" size="sm" asChild>
              <a href="https://www.github.com/bernard-ekoli" target="_blank" rel="noopener noreferrer">
                <Github className="h-5 w-5" />
                <span className="sr-only">GitHub</span>
              </a>
            </Button>
            <Button variant="ghost" size="sm" asChild>
              <a href="https://www.linkedin.com/in/bernard-ekoli-b03a1a301" target="_blank" rel="noopener noreferrer">
                <Linkedin className="h-5 w-5" />
                <span className="sr-only">LinkedIn</span>
              </a>
            </Button>
            <Button variant="ghost" size="sm" asChild>
              <a href="mailto:bernardedetekoli@gmail.com">
                <Mail className="h-5 w-5" />
                <span className="sr-only">Email</span>
              </a>
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div aria-hidden="true" className="absolute bottom-6 left-1/2 -translate-x-1/2">
        <ArrowDown className="size-5 text-muted-foreground" />
      </div>
    </section>
  )
}
