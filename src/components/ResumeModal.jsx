import { useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, Download, ExternalLink } from "lucide-react"
import { personalInfo } from "../data/portfolioData"

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose()
    }
    if (isOpen) {
      document.body.style.overflow = "hidden"
      window.addEventListener("keydown", handleKeyDown)
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [isOpen, onClose])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] bg-black/60 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 md:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Mohammed Arqam Nadeem Main Resume"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="editorial-surface rounded-xl w-full max-w-6xl h-[92vh] flex flex-col overflow-hidden shadow-2xl"
          >
            {/* Minimal Viewer Bar */}
            <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-border bg-surface">
              <div className="flex items-center gap-2">
                <a
                  href={personalInfo.resumeFilePath}
                  download={personalInfo.resumeDownloadName}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-foreground text-background text-xs font-semibold hover:opacity-90 transition-opacity"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Resume</span>
                </a>
                <a
                  href={personalInfo.resumeFilePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg editorial-subtle hover:border-border-strong text-foreground text-xs font-medium transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Open in Browser</span>
                </a>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-lg editorial-subtle hover:border-border-strong text-foreground cursor-pointer"
                aria-label="Close PDF viewer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Native Browser PDF Viewer */}
            <div className="flex-1 w-full h-full bg-neutral-900">
              <iframe
                src={personalInfo.resumeFilePath}
                title="Mohammed Arqam Nadeem Main Resume"
                width="100%"
                height="100%"
                style={{ border: "none" }}
                className="w-full h-full"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
