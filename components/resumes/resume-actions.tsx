import { Download, ExternalLink } from "lucide-react"

import { Button } from "@/components/ui/button"
import type { ResumeWithAvailability } from "@/types/resume"

interface ResumeActionsProps {
  resume: ResumeWithAvailability
  compact?: boolean
}

export function ResumeActions({ resume, compact = false }: ResumeActionsProps) {
  if (!resume.available) {
    return (
      <p role="status" className="text-sm text-muted-foreground">
        PDF unavailable
      </p>
    )
  }

  return (
    <div className={`flex flex-wrap gap-2 ${compact ? "" : "sm:gap-3"}`}>
      <Button asChild size={compact ? "sm" : "default"} variant="outline">
        <a
          href={resume.filePath}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${resume.title} résumé (opens in a new tab)`}
        >
          View résumé
          <ExternalLink aria-hidden="true" className="size-4" />
        </a>
      </Button>
      <Button asChild size={compact ? "sm" : "default"}>
        <a
          href={resume.filePath}
          download={resume.downloadFileName}
          aria-label={`Download ${resume.title} résumé PDF`}
        >
          Download PDF
          <Download aria-hidden="true" className="size-4" />
        </a>
      </Button>
    </div>
  )
}
