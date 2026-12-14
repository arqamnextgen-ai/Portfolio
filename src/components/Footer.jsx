import { personalInfo } from "../data/portfolioData"

const footerNav = [
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Achievements", href: "#achievements" },
  { name: "Contact", href: "#contact" },
]

export default function Footer({ onOpenResume }) {
  return (
    <footer className="border-t border-border py-12 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="font-display font-bold text-base text-foreground">
            {personalInfo.name}
          </div>
          <p className="text-xs text-muted-foreground">
            Founder of {personalInfo.brand} · {personalInfo.location}
          </p>
        </div>

        <nav className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-muted-foreground">
          {footerNav.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="hover:text-foreground transition-colors"
            >
              {item.name}
            </a>
          ))}
          <button
            type="button"
            onClick={onOpenResume}
            className="hover:text-foreground transition-colors cursor-pointer"
          >
            Resume
          </button>
        </nav>

        <p className="text-xs text-subtle">
          &copy; {new Date().getFullYear()} {personalInfo.name}
        </p>
      </div>
    </footer>
  )
}
