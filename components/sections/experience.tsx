import { ExperienceEntryView } from "@/components/experience/experience-entry"
import { getPublishedExperienceEntries } from "@/lib/experience"

export function Experience() {
  const entries = getPublishedExperienceEntries()

  if (entries.length === 0) {
    return null
  }

  return (
    <section id="experience" className="section-space">
      <div className="site-container">
        <div className="mb-7 max-w-2xl space-y-3 sm:mb-9">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            Professional Experience
          </p>
          <h2 className="section-heading text-foreground">My engineering journey.</h2>
        </div>
        <div>
          {entries.map((entry) => (
            <ExperienceEntryView key={entry.id} entry={entry} />
          ))}
        </div>
      </div>
    </section>
  )
}
