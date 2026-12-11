import { profile } from "@/content/profile"

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="section-space bg-muted/30">
      <div className="site-container">
        <div className="grid gap-8 lg:grid-cols-[minmax(10rem,0.65fr)_minmax(0,1.65fr)_minmax(14rem,0.9fr)] lg:gap-12">
          <div>
            <h2 id="about-heading" className="section-heading text-foreground">
              {profile.about.heading}
            </h2>
          </div>

          <div className="space-y-5 text-base leading-relaxed text-foreground sm:text-lg">
            {profile.about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <aside className="border-t border-border pt-6 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0">
            <dl className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
              {profile.about.details.map(({ label, value }) => (
                <div key={label} className="space-y-1">
                  <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                    {label}
                  </dt>
                  <dd className="text-sm font-medium leading-relaxed text-foreground">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  )
}
