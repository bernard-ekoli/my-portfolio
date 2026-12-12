import { FileText } from "lucide-react"

import { ResumeActions } from "@/components/resumes/resume-actions"
import { ResumeCard } from "@/components/resumes/resume-card"
import { Card, CardContent } from "@/components/ui/card"
import { getPublishedResumes, getPrimaryResume } from "@/lib/resumes"

export function ResumeCentre() {
  const resumes = getPublishedResumes()
  const primaryResume = getPrimaryResume()
  const specializedResumes = resumes.filter((resume) => !resume.primary)

  return (
    <section id="resume" className="section-space">
      <div className="site-container">
        <div className="mb-8 max-w-2xl space-y-3 sm:mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            Résumé
          </p>
          <h2 className="section-heading text-foreground">My professional profile.</h2>
          <p className="text-base leading-relaxed text-muted-foreground">
            Explore my experience and technical capabilities through role-specific résumés.
          </p>
        </div>

        <Card className="surface-card mb-5 overflow-hidden border-primary/30">
          <CardContent className="grid gap-6 p-5 sm:p-7 md:grid-cols-[1fr_auto] md:items-center md:gap-10">
            <div className="flex items-start gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-md bg-accent text-accent-foreground">
                <FileText aria-hidden="true" className="size-5" />
              </span>
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                  Master résumé
                </p>
                <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                  {primaryResume.title}
                </h3>
                <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
                  {primaryResume.description}
                </p>
              </div>
            </div>
            <ResumeActions resume={primaryResume} />
          </CardContent>
        </Card>

        {specializedResumes.length > 0 && (
          <div className="grid items-stretch gap-4 md:grid-cols-2">
            {specializedResumes.map((resume) => (
              <ResumeCard key={resume.id} resume={resume} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
