import { ProjectPreview } from "@/components/projects/project-preview"
import type { Project, ProjectImage } from "@/types/project"

interface ProjectGalleryProps {
  project: Project
  images: ProjectImage[]
}

export function ProjectGallery({ project, images }: ProjectGalleryProps) {
  if (images.length === 0) {
    return null
  }

  return (
    <section aria-labelledby="project-gallery-heading" className="space-y-5">
      <h2 id="project-gallery-heading" className="text-xl font-semibold tracking-tight">
        Project gallery
      </h2>
      <div className="grid gap-5 md:grid-cols-2">
        {images.map((image, index) => (
        <div
          key={image.src}
          className={`space-y-2 ${images.length === 1 ? "md:col-span-2" : ""}`}
        >
          <ProjectPreview
            project={project}
            image={image}
            priority={index === 0}
          />
          {image.caption && (
            <p className="text-sm text-muted-foreground">{image.caption}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
