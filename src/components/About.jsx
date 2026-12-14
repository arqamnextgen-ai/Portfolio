import Section from "./Section"
import { aboutData, personalInfo } from "../data/portfolioData"

export default function About() {
  return (
    <Section id="about" title="About">
      <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left: Editorial Pull Statement & Anchors */}
        <div className="lg:col-span-5 space-y-8 lg:sticky lg:top-28">
          <p className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.025em] leading-[1.2] text-foreground">
            {aboutData.leadStatement}
          </p>

          <dl className="border-t border-border divide-y divide-border text-sm">
            <div className="py-3.5 flex items-center justify-between gap-4">
              <dt className="text-muted-foreground">Organization</dt>
              <dd className="font-medium text-foreground">{personalInfo.brand}</dd>
            </div>
            <div className="py-3.5 flex items-center justify-between gap-4">
              <dt className="text-muted-foreground">University</dt>
              <dd className="font-medium text-foreground">Integral University Lucknow</dd>
            </div>
            <div className="py-3.5 flex items-center justify-between gap-4">
              <dt className="text-muted-foreground">Based in</dt>
              <dd className="font-medium text-foreground">{personalInfo.location}</dd>
            </div>
          </dl>
        </div>

        {/* Right: Narrative & Focus Pillars */}
        <div className="lg:col-span-7 space-y-10">
          <div className="space-y-5 text-base sm:text-[1.0625rem] text-muted-foreground leading-[1.75]">
            {aboutData.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 gap-x-8 gap-y-6 pt-8 border-t border-border">
            {aboutData.pillars.map((pillar) => (
              <div key={pillar.label} className="space-y-1.5">
                <h3 className="font-display text-sm font-bold text-foreground">
                  {pillar.label}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {pillar.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}
