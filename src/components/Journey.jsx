import Section from "./Section"
import { journeyMilestones } from "../data/portfolioData"

export default function Journey() {
  return (
    <Section
      id="journey"
      title="Engineering Journey"
      subtitle="Chronological progression across computer science fundamentals, applied AI/ML, and product entrepreneurship."
    >
      {/* Horizontal Editorial Timeline (Desktop) / Vertical (Mobile) */}
      <div className="relative">
        <div className="hidden md:block absolute top-[15px] left-0 right-0 h-px bg-border" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {journeyMilestones.map((item) => (
            <div
              key={item.year}
              className="relative pl-8 md:pl-0 border-l md:border-l-0 border-border"
            >
              {/* Timeline Node */}
              <div className="flex items-center gap-3 mb-5">
                <span className="absolute -left-[5px] md:static w-2.5 h-2.5 rounded-full bg-primary ring-4 ring-background shrink-0" />
                <span className="font-mono text-xs font-medium text-primary bg-surface-subtle px-2.5 py-1 rounded border border-border">
                  {item.year}
                </span>
              </div>

              <h3 className="font-display text-xl font-bold text-foreground mb-2.5">
                {item.title}
              </h3>
              <p className="text-sm sm:text-[0.9375rem] text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
