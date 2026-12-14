import { useState } from "react"
import { MotionConfig } from "framer-motion"
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import About from "./components/About"
import Journey from "./components/Journey"
import Projects from "./components/Projects"
import Internship from "./components/Internship"
import Achievements from "./components/Achievements"
import Skills from "./components/Skills"
import Education from "./components/Education"
import GitHubActivity from "./components/GitHubActivity"
import Contact from "./components/Contact"
import Footer from "./components/Footer"
import ResumeModal from "./components/ResumeModal"
import ErrorBoundary from "./components/ErrorBoundary"

function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false)
  const openResume = () => setIsResumeOpen(true)

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-primary focus:text-white focus:text-sm focus:font-semibold"
        >
          Skip to main content
        </a>

        <Navbar onOpenResume={openResume} />

        <main id="main-content" className="flex-1">
          <ErrorBoundary><Hero onOpenResume={openResume} /></ErrorBoundary>
          <ErrorBoundary><About /></ErrorBoundary>
          <ErrorBoundary><Journey /></ErrorBoundary>
          <ErrorBoundary><Projects /></ErrorBoundary>
          <ErrorBoundary><Internship /></ErrorBoundary>
          <ErrorBoundary><Achievements /></ErrorBoundary>
          <ErrorBoundary><Skills /></ErrorBoundary>
          <ErrorBoundary><Education onOpenResume={openResume} /></ErrorBoundary>
          <ErrorBoundary><GitHubActivity /></ErrorBoundary>
          <ErrorBoundary><Contact /></ErrorBoundary>
        </main>

        <Footer onOpenResume={openResume} />
        <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
      </div>
    </MotionConfig>
  )
}

export default App
