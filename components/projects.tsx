import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import { ExternalLink, Github } from "lucide-react"

export function Projects() {
  const projects = [
    {
      title: "TheNigerianProperties",
      description:
        "A full-stack real estate platform for property listings, search, filtering, and agent enquiries. Includes an admin panel for managing listings and an agent dashboard for handling incoming enquiries.",
      status: "Completed",
      technologies: ["NextJs/ReactJS", "Node.js", "MongoDB", "Flutterwave API", "JWT", "Paystack API"],
      image: "/theNigeriapropertiesimage.png",
      liveUrl: "https://www.thenigerianproperties.com",
      githubUrl: "https://github.com/bernard-ekoli/theNigerianPropertiesFrontend.git",
    },
    {
      title: "Ekmark",
      description:
        "A full-stack SaaS application for batch image watermarking. Users can process up to 10 images at once without creating an account, and the platform also exposes the watermarking functionality through a public REST API.",
      status: "Completed",
      technologies: ["NextJs/ReactJS", "Node.js/Express", "TypeScript", "Firebase"],
      image: "/ekmark-image.png",
      liveUrl: "https://ekmark.ekolix.com.ng",
      githubUrl: "https://github.com/bernard-ekoli/ekmark-frontend.git",
    },
    {
      title: "EkolisPay",
      description:
        "A fintech platform I'm currently developing for managing multi-currency balances and payment flows. I'm building the backend ledger, virtual account integrations, webhook handling, and application interface around licensed financial infrastructure.",
      status: "In Development",
      technologies: ["NextJs/ReactJS", "Node.js/Express", "TypeScript", "PostgreSQL"],
      image: "/ekolispay.png",
      liveUrl: "#",
      githubUrl: "https://github.com/bernard-ekoli/ekolispay-frontend",
    },
  ]

  return (
    <section id="projects" className="section-space">
      <div className="site-container">
        <div className="mb-12 text-center sm:mb-14">
          <h2 className="section-heading mb-4 text-foreground">Featured Projects</h2>
          <p className="mx-auto max-w-2xl text-base text-muted-foreground sm:text-lg">
            A selection of products and client work I&apos;ve built and shipped.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Card key={project.title} className="surface-card group hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md">
              <div className="relative aspect-video overflow-hidden rounded-t-lg">
                <Image
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  fill
                  sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-semibold tracking-tight sm:text-xl">{project.title}</CardTitle>
                  <Badge
                    variant={
                      project.status === "Completed"
                        ? "default"
                        : project.status === "In Development"
                          ? "secondary"
                          : "outline"
                    }
                  >
                    {project.status}
                  </Badge>
                </div>
                <CardDescription className="text-sm leading-relaxed">{project.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    {project.liveUrl && (
                      <Button size="sm" asChild>
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-4 w-4 mr-2" />
                          Live Demo
                        </a>
                      </Button>
                    )}
                    {project.githubUrl && (
                      <Button size="sm" variant="outline" asChild>
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                          <Github className="h-4 w-4 mr-2" />
                          Code
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
