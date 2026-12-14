import { useState, useEffect } from "react"
import Section from "./Section"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowUpRight, ExternalLink, X, Check } from "lucide-react"
import { GithubIcon } from "./icons"
import { projectsData, projectCategories } from "../data/portfolioData"
import { cn } from "../lib/utils"

function ProjectVisualDiagram({ id }) {
  if (id === "astropic") {
    return (
      <div className="editorial-subtle rounded-lg p-6 h-full flex flex-col justify-between gap-6">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span className="font-medium text-foreground">ASTROPIC Ecosystem Map</span>
          <span className="font-mono">Parent Brand</span>
        </div>
        <div className="space-y-2.5">
          <div className="editorial-surface rounded-md px-3.5 py-2.5 flex items-center justify-between text-xs">
            <span className="font-display font-bold text-foreground">AURIX</span>
            <span className="text-muted-foreground">Autonomous Engineering</span>
          </div>
          <div className="editorial-surface rounded-md px-3.5 py-2.5 flex items-center justify-between text-xs">
            <span className="font-display font-bold text-foreground">ASTRA</span>
            <span className="text-muted-foreground">University Intelligence SaaS</span>
          </div>
          <div className="editorial-surface rounded-md px-3.5 py-2.5 flex items-center justify-between text-xs">
            <span className="font-display font-bold text-foreground">Andromeda</span>
            <span className="text-muted-foreground">Unified AI Architecture</span>
          </div>
        </div>
      </div>
    )
  }

  if (id === "aurix") {
    return (
      <div className="editorial-subtle rounded-lg p-5 flex flex-col justify-between gap-4">
        <div className="flex items-center justify-between text-[11px] font-mono text-muted-foreground">
          <span>aurix / autonomous-agent</span>
          <span className="text-primary">Multi-Model</span>
        </div>
        <div className="editorial-surface rounded-md p-3 font-mono text-[11px] text-foreground/85 space-y-1">
          <div>1. analyze_repository(target)</div>
          <div>2. identify_defects(context=memory)</div>
          <div className="text-primary">3. remediate_code(verified=true)</div>
        </div>
      </div>
    )
  }

  if (id === "astra") {
    return (
      <div className="editorial-subtle rounded-lg p-5 flex flex-col justify-between gap-4">
        <div className="flex items-center justify-between text-[11px] font-mono text-muted-foreground">
          <span>astra / integral-university</span>
          <span className="text-primary">Multi-Tenant SaaS</span>
        </div>
        <div className="grid grid-cols-2 gap-2.5 text-xs">
          <div className="editorial-surface rounded-md p-2.5">
            <div className="font-medium text-foreground">Access &amp; Security</div>
            <div className="text-[11px] text-muted-foreground mt-0.5">RBAC · Row-Level Security</div>
          </div>
          <div className="editorial-surface rounded-md p-2.5">
            <div className="font-medium text-foreground">Document Pipeline</div>
            <div className="text-[11px] text-muted-foreground mt-0.5">PDF · OCR · Multimodal</div>
          </div>
        </div>
      </div>
    )
  }

  return null
}

function ProjectLinks({ project }) {
  return (
    <div className="flex items-center gap-3">
      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.name} GitHub repository`}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
        >
          <GithubIcon className="w-3.5 h-3.5" />
          <span>GitHub</span>
        </a>
      )}
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.name} Live Demo`}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          <span>Live Demo</span>
        </a>
      )}
    </div>
  )
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [selectedProject, setSelectedProject] = useState(null)

  const isFiltered = activeCategory !== "All"
  const filteredProjects = isFiltered
    ? projectsData.filter((p) => p.category === activeCategory)
    : projectsData

  const astropicProject = !isFiltered
    ? filteredProjects.find((p) => p.id === "astropic")
    : null
  const primaryProjects = !isFiltered
    ? filteredProjects.filter((p) => p.prominence === "primary")
    : []
  const secondaryProjects = !isFiltered
    ? filteredProjects.filter((p) => p.prominence === "secondary")
    : filteredProjects

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSelectedProject(null)
    }
    if (selectedProject) {
      document.body.style.overflow = "hidden"
      window.addEventListener("keydown", handleKeyDown)
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [selectedProject])

  return (
    <Section
      id="projects"
      title="Selected Projects"
      subtitle="From ASTROPIC as a parent AI ecosystem to autonomous engineering systems, university SaaS platforms, geospatial logistics, and next-generation architecture."
    >
      {/* Minimal Editorial Category Tabs */}
      <div
        className="flex flex-wrap items-center gap-x-6 gap-y-2 pb-6 mb-10 border-b border-border"
        role="tablist"
        aria-label="Project categories"
      >
        {projectCategories.map((category) => {
          const isActive = activeCategory === category
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "relative pb-1.5 text-sm font-medium transition-colors cursor-pointer",
                isActive
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {category}
              {isActive && (
                <motion.span
                  layoutId="project-category-underline"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  className="absolute left-0 right-0 bottom-0 h-[2px] bg-primary"
                />
              )}
            </button>
          )
        })}
      </div>

      <div className="space-y-8">
        {/* 1. ASTROPIC — Prominent Parent Ecosystem Feature */}
        {astropicProject && (
          <article className="editorial-surface rounded-xl p-7 sm:p-10 shadow-editorial hover:shadow-editorial-hover dark:hover:shadow-editorial-dark transition-shadow">
            <div className="grid lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-3 text-xs">
                    <span className="font-semibold text-primary">
                      {astropicProject.roleLabel}
                    </span>
                    <span className="text-border-strong">·</span>
                    <span className="text-muted-foreground">{astropicProject.status}</span>
                  </div>

                  <h3 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
                    {astropicProject.name}
                  </h3>

                  <p className="text-base text-muted-foreground leading-relaxed max-w-2xl">
                    {astropicProject.shortDescription}
                  </p>

                  <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl">
                    {astropicProject.architectureNote}
                  </p>
                </div>

                <div className="pt-5 border-t border-border flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-2">
                    {astropicProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs px-2.5 py-1 rounded-md editorial-subtle text-foreground/85"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-5">
                    <ProjectLinks project={astropicProject} />
                    <button
                      type="button"
                      onClick={() => setSelectedProject(astropicProject)}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline cursor-pointer"
                    >
                      <span>View Details</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <ProjectVisualDiagram id="astropic" />
              </div>
            </div>
          </article>
        )}

        {/* 2. AURIX & ASTRA — Prominent Two-Column Editorial Split */}
        {primaryProjects.length > 0 && (
          <div className="grid lg:grid-cols-2 gap-8">
            {primaryProjects.map((project) => (
              <article
                key={project.id}
                className="editorial-surface rounded-xl p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-editorial hover:shadow-editorial-hover dark:hover:shadow-editorial-dark transition-shadow"
              >
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-primary">{project.roleLabel}</span>
                    <span className="font-mono text-muted-foreground">{project.status}</span>
                  </div>

                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-2.5">
                      {project.name}
                    </h3>
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                      {project.shortDescription}
                    </p>
                  </div>

                  <ProjectVisualDiagram id={project.id} />

                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {project.architectureNote}
                  </p>
                </div>

                <div className="pt-5 border-t border-border space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[11px] px-2.5 py-1 rounded editorial-subtle text-foreground/85"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <ProjectLinks project={project} />
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline cursor-pointer"
                    >
                      <span>View Details</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* 3. Nexora AI, CareerPilot AI, Andromeda (or filtered view) */}
        {secondaryProjects.length > 0 && (
          <div
            className={cn(
              "grid gap-6",
              secondaryProjects.length === 1
                ? "grid-cols-1 max-w-2xl"
                : secondaryProjects.length === 2
                  ? "grid-cols-1 md:grid-cols-2"
                  : "grid-cols-1 md:grid-cols-3"
            )}
          >
            {secondaryProjects.map((project) => (
              <article
                key={project.id}
                className="editorial-surface rounded-xl p-6 flex flex-col justify-between gap-6 hover:border-border-strong transition-colors"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-medium text-primary">{project.category}</span>
                    <span className="font-mono text-[11px] text-muted-foreground">
                      {project.status}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-foreground mb-1">
                      {project.name}
                    </h3>
                    <p className="text-xs font-medium text-subtle mb-3">{project.roleLabel}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {project.shortDescription}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-border space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[11px] px-2 py-0.5 rounded editorial-subtle text-foreground/80"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <ProjectLinks project={project} />
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline cursor-pointer"
                    >
                      <span>View Details</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Editorial Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[80] bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-detail-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="editorial-surface rounded-xl max-w-2xl w-full max-h-[88vh] overflow-y-auto p-6 sm:p-8 shadow-xl"
            >
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-border">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-semibold text-primary">
                      {selectedProject.roleLabel}
                    </span>
                    <span className="text-border-strong">·</span>
                    <span className="font-mono text-muted-foreground">
                      {selectedProject.status}
                    </span>
                  </div>
                  <h3
                    id="project-detail-title"
                    className="font-display text-2xl sm:text-3xl font-bold text-foreground"
                  >
                    {selectedProject.name}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="p-2 rounded-lg editorial-subtle text-foreground cursor-pointer"
                  aria-label="Close project details"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="py-6 space-y-6">
                <p className="text-base text-foreground leading-relaxed">
                  {selectedProject.shortDescription}
                </p>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="editorial-subtle rounded-lg p-4 space-y-1.5">
                    <h4 className="font-display text-xs font-bold uppercase tracking-wide text-muted-foreground">
                      Problem
                    </h4>
                    <p className="text-sm text-foreground/90 leading-relaxed">
                      {selectedProject.problem}
                    </p>
                  </div>
                  <div className="editorial-subtle rounded-lg p-4 space-y-1.5">
                    <h4 className="font-display text-xs font-bold uppercase tracking-wide text-muted-foreground">
                      Architecture &amp; Approach
                    </h4>
                    <p className="text-sm text-foreground/90 leading-relaxed">
                      {selectedProject.solution}
                    </p>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <h4 className="font-display text-sm font-bold text-foreground">
                    Key Capabilities
                  </h4>
                  <ul className="space-y-2">
                    {selectedProject.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-muted-foreground"
                      >
                        <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2.5">
                  <h4 className="font-display text-sm font-bold text-foreground">
                    Verified Stack &amp; Focus
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-xs px-2.5 py-1 rounded editorial-subtle text-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-border flex items-center justify-between gap-4">
                <ProjectLinks project={selectedProject} />
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="px-4 py-2 rounded-lg editorial-subtle text-xs font-semibold text-foreground cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  )
}
