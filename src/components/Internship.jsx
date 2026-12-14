import Section from "./Section"
import { experienceData } from "../data/portfolioData"

export default function Internship() {
  return (
    <Section
      id="experience"
      title="Experience"
      subtitle="Hands-on engineering internships across Agentic AI workflows, LLM automation, and Deep Learning."
    >
      <div className="border-t border-border divide-y divide-border">
        {experienceData.map((exp) => (
          <article
            key={exp.role}
            className="py-10 first:pt-8 last:pb-2 grid lg:grid-cols-12 gap-6 lg:gap-12"
          >
            {/* Left Column: Company, Role, Duration, Location */}
            <div className="lg:col-span-4 space-y-2">
              <div className="font-mono text-xs text-primary font-medium">
                {exp.duration}
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-foreground leading-snug">
                {exp.company}
              </h3>
              <p className="text-sm font-semibold text-foreground/85">{exp.role}</p>
              <p className="text-xs text-muted-foreground pt-1">
                {exp.location} · {exp.type}
              </p>
            </div>

            {/* Right Column: Responsibilities, Outcome, Technologies */}
            <div className="lg:col-span-8 space-y-5">
              <p className="text-base text-foreground leading-relaxed">{exp.summary}</p>

              <ul className="space-y-2.5 text-sm text-muted-foreground leading-relaxed">
                {exp.responsibilities.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="editorial-subtle rounded-lg px-4 py-3 text-sm">
                <span className="font-semibold text-foreground">Outcome: </span>
                <span className="text-muted-foreground">{exp.outcome}</span>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[11px] px-2.5 py-1 rounded editorial-surface text-foreground/80"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}
