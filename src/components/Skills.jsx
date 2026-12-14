import Section from "./Section"
import { skillCategories } from "../data/portfolioData"

export default function Skills() {
  return (
    <Section
      id="skills"
      title="Technical Capabilities"
      subtitle="Core languages, frameworks, AI/ML tooling, databases, and engineering foundations used across production and research builds."
    >
      <div className="border-t border-border divide-y divide-border">
        {skillCategories.map((category) => (
          <div
            key={category.id}
            className="py-6 sm:py-7 grid md:grid-cols-12 gap-4 md:gap-8 items-baseline"
          >
            <div className="md:col-span-4">
              <h3 className="font-display text-base sm:text-lg font-bold text-foreground">
                {category.title}
              </h3>
            </div>

            <div className="md:col-span-8 flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <span
                  key={skill}
                  className="text-sm px-3 py-1.5 rounded-md editorial-surface text-foreground/90"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}
