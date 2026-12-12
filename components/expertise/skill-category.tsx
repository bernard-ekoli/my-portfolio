import {
  BrainCircuit,
  Database,
  MonitorCog,
  ServerCog,
  Smartphone,
  Wrench,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import type { SkillCategory, SkillIconName } from "@/types/skills"

const iconMap: Record<SkillIconName, typeof MonitorCog> = {
  monitor: MonitorCog,
  server: ServerCog,
  brain: BrainCircuit,
  database: Database,
  wrench: Wrench,
  smartphone: Smartphone,
}

export function SkillCategoryCard({ category }: { category: SkillCategory }) {
  const Icon = iconMap[category.icon]

  return (
    <Card className="h-full gap-5 p-0">
      <CardHeader className="gap-4 px-5 pt-5 sm:px-6 sm:pt-6">
        <div className="flex items-center justify-between gap-4">
          <span className="flex size-9 items-center justify-center rounded-md border border-border bg-muted text-foreground">
            <Icon aria-hidden="true" className="size-4" />
          </span>
          {category.learningStatus && (
            <Badge variant="secondary">{category.learningStatus}</Badge>
          )}
        </div>
        <div className="space-y-2">
          <h3 className="text-lg font-semibold tracking-tight sm:text-xl">
            {category.title}
          </h3>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {category.description}
          </p>
        </div>
      </CardHeader>
      <CardContent className="space-y-5 px-5 pb-5 sm:px-6 sm:pb-6">
        {category.technologies.length > 0 && (
          <div className="space-y-2">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Technologies
            </p>
            <div className="flex flex-wrap gap-2" aria-label={`${category.title} technologies`}>
              {category.technologies.map((technology) => (
                <Badge key={technology} variant="outline">
                  {technology}
                </Badge>
              ))}
            </div>
          </div>
        )}
        {category.capabilities.length > 0 && (
          <div className="space-y-2">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Capabilities
            </p>
            <ul className="space-y-1.5 text-sm text-muted-foreground">
              {category.capabilities.map((capability) => (
                <li key={capability} className="flex gap-2">
                  <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-primary" />
                  {capability}
                </li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
