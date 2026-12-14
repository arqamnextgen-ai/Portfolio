import { useState, useEffect } from "react"
import Section from "./Section"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowUpRight, X } from "lucide-react"
import { educationData, certificationsData, personalInfo } from "../data/portfolioData"

export default function Education({ onOpenResume }) {
  const [selectedCert, setSelectedCert] = useState(null)

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSelectedCert(null)
    }
    if (selectedCert) {
      document.body.style.overflow = "hidden"
      window.addEventListener("keydown", handleKeyDown)
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [selectedCert])

  return (
    <Section
      id="education"
      title="Education & Certifications"
      subtitle="Academic foundation in Computer Science and verified university-issued technical credentials."
    >
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left: Academic Education */}
        <div className="lg:col-span-6 editorial-surface rounded-xl p-7 sm:p-8 space-y-6">
          <div className="space-y-2 pb-6 border-b border-border">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-mono text-primary font-medium">
                {educationData.duration}
              </span>
              <span className="font-mono text-muted-foreground">
                CGPA: {educationData.cgpa}
              </span>
            </div>

            <h3 className="font-display text-xl sm:text-2xl font-bold text-foreground">
              {educationData.university}
            </h3>
            <p className="text-base font-medium text-foreground/85">
              {educationData.degree}
            </p>
            <p className="text-sm text-muted-foreground">{educationData.location}</p>
          </div>

          <div className="space-y-3">
            <h4 className="font-display text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Relevant Coursework
            </h4>
            <div className="grid sm:grid-cols-2 gap-2.5 text-sm text-foreground/90">
              {educationData.coursework.map((course) => (
                <div key={course} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                  <span>{course}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Certifications */}
        <div className="lg:col-span-6 space-y-4">
          <div className="flex items-center justify-between pb-2">
            <h3 className="font-display text-lg font-bold text-foreground">
              Certifications
            </h3>
            <span className="text-xs text-muted-foreground">
              Issued by Integral University
            </span>
          </div>

          <div className="border-t border-border divide-y divide-border">
            {certificationsData.map((cert) => (
              <div
                key={cert.id}
                className="py-4 flex items-center justify-between gap-4"
              >
                <div>
                  <h4 className="font-display text-base font-semibold text-foreground">
                    {cert.name}
                  </h4>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {cert.issuer} · <span className="font-mono">{cert.year}</span>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline cursor-pointer shrink-0"
                >
                  <span>Details</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Credential Detail Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-[80] bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-detail-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="editorial-surface rounded-xl max-w-lg w-full p-6 sm:p-7 shadow-xl space-y-5"
            >
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-border">
                <div>
                  <p className="font-mono text-xs text-primary">
                    {selectedCert.issuer} · {selectedCert.year}
                  </p>
                  <h3
                    id="cert-detail-title"
                    className="font-display text-xl font-bold text-foreground mt-1"
                  >
                    {selectedCert.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  className="p-2 rounded-lg editorial-subtle text-foreground cursor-pointer"
                  aria-label="Close credential details"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3">
                <p className="text-xs text-muted-foreground">
                  Awarded to <span className="font-medium text-foreground">{personalInfo.name}</span>
                </p>
                <p className="text-sm text-foreground/90 leading-relaxed">
                  {selectedCert.summary}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {selectedCert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="font-mono text-[11px] px-2.5 py-1 rounded editorial-subtle text-foreground"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-border flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCert(null)
                    if (onOpenResume) onOpenResume()
                  }}
                  className="text-xs font-semibold text-primary hover:underline cursor-pointer"
                >
                  View Resume PDF →
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  className="px-3.5 py-1.5 rounded-lg editorial-subtle text-xs font-semibold text-foreground cursor-pointer"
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
