import { BrainCircuit, FileText, Layers3, PanelsTopLeft, ServerCog } from "lucide-react"
import type { LucideIcon } from "lucide-react"

import { ResumeActions } from "@/components/resumes/resume-actions"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import type { ResumeIconName, ResumeWithAvailability } from "@/types/resume"

const iconMap: Record<ResumeIconName, LucideIcon> = {
  "file-text": FileText,
  brain: BrainCircuit,
  layers: Layers3,
  server: ServerCog,
  "panels-top-left": PanelsTopLeft,
}

interface ResumeCardProps {
  resume: ResumeWithAvailability
}

export function ResumeCard({ resume }: ResumeCardProps) {
  const Icon = iconMap[resume.icon]

  return (
    <Card className="surface-card h-full">
      <CardHeader className="gap-4">
        <span className="flex size-10 items-center justify-center rounded-md border border-border bg-muted text-foreground">
          <Icon aria-hidden="true" className="size-5" />
        </span>
        <div className="space-y-2">
          <h3 className="text-lg font-semibold tracking-tight">{resume.title}</h3>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {resume.description}
          </p>
        </div>
      </CardHeader>
      <CardContent className="mt-auto space-y-4">
        {resume.relevantSkills.length > 0 && (
          <p className="text-xs leading-relaxed text-muted-foreground">
            {resume.relevantSkills.join(" · ")}
          </p>
        )}
        <ResumeActions resume={resume} compact />
      </CardContent>
    </Card>
  )
}
