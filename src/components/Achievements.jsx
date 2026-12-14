import Section from "./Section"
import { Award, Code2, Trophy, Users, Sparkles, Terminal } from "lucide-react"
import { achievementsData } from "../data/portfolioData"

const icons = {
  "gsa-2026": Sparkles,
  "hcl-guvi": Users,
  "promptwars-2026": Trophy,
  "build-with-ai": Award,
  "vac-coordinator": Users,
  "leetcode-500": Code2,
  "hackerrank-600": Terminal,
}

export default function Achievements() {
  return (
    <Section
      id="achievements"
      title="Achievements & Leadership"
      subtitle="Selected campus ambassadorships, technical event leadership, and verified algorithmic problem-solving milestones."
    >
      <div className="border-t border-border divide-y divide-border">
        {achievementsData.map((item) => {
          const Icon = icons[item.id] || Award
          return (
            <div
              key={item.id}
              className="py-6 sm:py-7 grid md:grid-cols-12 gap-4 md:gap-8 items-start"
            >
              <div className="md:col-span-5 flex items-start gap-3.5">
                <div className="p-2 rounded-lg editorial-subtle text-primary shrink-0 mt-0.5">
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-display text-base sm:text-lg font-bold text-foreground leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {item.organization}
                  </p>
                </div>
              </div>

              <div className="md:col-span-5">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="md:col-span-2 md:text-right flex md:flex-col items-center md:items-end justify-between gap-1">
                <span className="font-mono text-xs font-medium text-primary">
                  {item.date}
                </span>
                <span className="text-xs text-subtle">{item.status}</span>
              </div>
            </div>
          )
        })}
      </div>
    </Section>
  )
}
