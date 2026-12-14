import { useState, useEffect } from "react"
import { Moon, Sun, Menu, X, ArrowUpRight } from "lucide-react"
import { cn } from "../lib/utils"
import { motion, AnimatePresence } from "framer-motion"
import { personalInfo } from "../data/portfolioData"

const navLinks = [
  { name: "About", href: "#about", ids: ["about", "journey"] },
  { name: "Experience", href: "#experience", ids: ["experience"] },
  { name: "Projects", href: "#projects", ids: ["projects"] },
  { name: "Achievements", href: "#achievements", ids: ["achievements", "skills", "education"] },
  { name: "Contact", href: "#contact", ids: ["contact"] },
]

export default function Navbar({ onOpenResume }) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isDark, setIsDark] = useState(() => {
    if (typeof document !== "undefined") {
      return document.documentElement.classList.contains("dark")
    }
    return false
  })
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("home")

  useEffect(() => {
    const allIds = [
      "home",
      "about",
      "journey",
      "projects",
      "experience",
      "achievements",
      "skills",
      "education",
      "contact",
    ]

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16)
      const offset = 140
      let current = "home"
      for (const id of allIds) {
        const el = document.getElementById(id)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= offset && rect.bottom > offset) {
            current = id
            break
          }
        }
      }
      setActiveSection(current)
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    const root = document.documentElement
    if (isDark) {
      root.classList.add("dark")
      localStorage.setItem("theme", "dark")
    } else {
      root.classList.remove("dark")
      localStorage.setItem("theme", "light")
    }
  }, [isDark])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsMobileMenuOpen(false)
    }
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden"
      window.addEventListener("keydown", handleKeyDown)
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [isMobileMenuOpen])

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-colors duration-200",
          isScrolled ? "nav-backdrop border-b border-border" : "bg-transparent"
        )}
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-6">
          {/* Initials / Brand */}
          <a
            href="#home"
            className="font-display font-extrabold text-lg tracking-tight text-foreground flex items-center gap-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
          >
            <span>{personalInfo.initials}</span>
            <span className="text-primary">.</span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Primary Navigation">
            {navLinks.map((link) => {
              const isActive = link.ids.includes(activeSection)
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={cn(
                    "relative py-1 text-sm font-medium transition-colors",
                    isActive
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {link.name}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-primary"
                    />
                  )}
                </a>
              )
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenResume}
              className="hidden sm:inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg editorial-surface hover:border-border-strong text-xs font-semibold text-foreground transition-colors cursor-pointer"
            >
              <span>Resume</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground" />
            </button>

            <button
              type="button"
              onClick={() => setIsDark((prev) => !prev)}
              className="p-2 rounded-lg editorial-surface hover:border-border-strong text-foreground transition-colors cursor-pointer"
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              title={isDark ? "Switch to light mode" : "Switch to dark mode"}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              className="md:hidden p-2 rounded-lg editorial-surface text-foreground cursor-pointer"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={isMobileMenuOpen}
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-[70] md:hidden bg-background flex flex-col"
          >
            <div className="h-16 px-5 flex items-center justify-between border-b border-border">
              <span className="font-display font-extrabold text-lg text-foreground">
                {personalInfo.initials}
                <span className="text-primary">.</span>
              </span>
              <button
                type="button"
                className="p-2 rounded-lg editorial-surface text-foreground cursor-pointer"
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label="Close menu"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <nav className="flex-1 px-6 py-8 flex flex-col gap-1" aria-label="Mobile Navigation">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="py-3.5 text-2xl font-display font-bold text-foreground border-b border-border/60 hover:text-primary transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </nav>

            <div className="p-6 border-t border-border flex flex-col gap-3">
              <button
                type="button"
                onClick={() => {
                  setIsMobileMenuOpen(false)
                  onOpenResume()
                }}
                className="w-full py-3 rounded-lg bg-foreground text-background text-sm font-semibold cursor-pointer"
              >
                View Resume
              </button>
              <a
                href={personalInfo.resumeFilePath}
                download={personalInfo.resumeDownloadName}
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full py-3 rounded-lg editorial-surface text-foreground text-sm font-semibold text-center"
              >
                Download Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
