import { motion } from "framer-motion"
import { ArrowRight, Download, Eye } from "lucide-react"
import { GithubIcon, LinkedinIcon } from "./icons"
import { personalInfo } from "../data/portfolioData"

export default function Hero({ onOpenResume }) {
  return (
    <section
      id="home"
      className="pt-28 pb-20 sm:pt-36 sm:pb-28 px-5 sm:px-8"
    >
      <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left: Editorial Narrative */}
        <div className="lg:col-span-7 space-y-8">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="text-sm font-medium text-primary tracking-tight"
          >
            {personalInfo.positioning}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-4"
          >
            <h1 className="font-display text-[2.5rem] sm:text-5xl lg:text-[3.75rem] font-extrabold tracking-[-0.035em] leading-[1.05] text-foreground">
              {personalInfo.name}
            </h1>
            <p className="font-display text-xl sm:text-2xl lg:text-[1.75rem] font-semibold tracking-[-0.02em] text-muted-foreground leading-snug">
              {personalInfo.headline}
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="text-base sm:text-[1.0625rem] text-muted-foreground max-w-xl leading-[1.7]"
          >
            {personalInfo.heroIntro}
          </motion.p>

          {/* Primary & Secondary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-foreground text-background text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              <span>Explore My Work</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#about"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg editorial-surface hover:border-border-strong text-foreground text-sm font-semibold transition-colors"
            >
              <span>About Me</span>
            </a>
          </motion.div>

          {/* Direct Links & Resume */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="pt-6 border-t border-border flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground"
          >
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-foreground transition-colors font-medium"
            >
              <GithubIcon className="w-4 h-4" />
              <span>GitHub</span>
            </a>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-foreground transition-colors font-medium"
            >
              <LinkedinIcon className="w-4 h-4" />
              <span>LinkedIn</span>
            </a>

            <span className="hidden sm:inline text-border-strong">|</span>

            <a
              href={personalInfo.resumeFilePath}
              download={personalInfo.resumeDownloadName}
              className="inline-flex items-center gap-1.5 text-foreground hover:text-primary transition-colors font-medium"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume</span>
            </a>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors font-medium cursor-pointer"
            >
              <Eye className="w-4 h-4" />
              <span>View PDF</span>
            </button>
          </motion.div>
        </div>

        {/* Right: Clean Studio Portrait */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <figure className="max-w-md mx-auto lg:ml-auto">
            <div className="p-2 editorial-surface rounded-xl shadow-editorial">
              <div className="overflow-hidden rounded-lg aspect-[4/4.6] bg-surface-subtle">
                <img
                  src={personalInfo.profileImage}
                  alt={personalInfo.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
            <figcaption className="mt-3 flex items-center justify-between text-xs text-muted-foreground px-1">
              <span>{personalInfo.location}</span>
              <span className="font-mono">{personalInfo.brand}</span>
            </figcaption>
          </figure>
        </motion.div>
      </div>
    </section>
  )
}
