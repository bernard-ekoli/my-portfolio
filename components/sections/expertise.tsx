import { getPublishedSkillCategories } from "@/lib/skills"
import { SkillCategoryCard } from "@/components/expertise/skill-category"

export function Expertise() {
  const categories = getPublishedSkillCategories()

  if (categories.length === 0) {
    return null
  }

  return (
    <section id="skills" className="section-space">
      <div className="site-container">
        <div className="mb-9 max-w-2xl space-y-3 sm:mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            Technical Expertise
          </p>
          <h2 className="section-heading text-foreground">What I work with.</h2>
          <p className="text-base leading-relaxed text-muted-foreground">
            The technologies and engineering practices behind my products.
          </p>
        </div>
        <div className="grid items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {categories.map((category) => (
            <SkillCategoryCard key={category.id} category={category} />
          ))}
        </div>
      </div>
    </section>
  )
}
