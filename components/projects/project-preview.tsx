import Image from "next/image"

import type { Project, ProjectImage } from "@/types/project"

interface ProjectPreviewProps {
  project: Project
  image?: ProjectImage | null
  priority?: boolean
}

export function ProjectPreview({
  project,
  image = project.image,
  priority = false,
}: ProjectPreviewProps) {
  return (
    <div className="relative aspect-[16/9] overflow-hidden rounded-lg border border-border bg-muted">
      {image ? (
        <Image
          src={image.src}
          alt={image.alt}
          fill
          priority={priority}
          sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 76rem"
          className="object-contain"
        />
      ) : (
        <div
          role="img"
          aria-label={`${project.name} project preview has not been added`}
          className="flex h-full items-center justify-center px-6 text-center"
        >
          <div className="space-y-2">
            <p className="text-sm font-medium text-foreground">Project preview</p>
            <p className="text-sm text-muted-foreground">Preview not yet added</p>
          </div>
        </div>
      )}
    </div>
  )
}
