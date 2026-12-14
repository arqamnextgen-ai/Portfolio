import { useState } from "react"
import Section from "./Section"
import { Mail, Copy, Check, ArrowUpRight, Send, CheckCircle2 } from "lucide-react"
import { GithubIcon, LinkedinIcon } from "./icons"
import { personalInfo } from "../data/portfolioData"

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" })
  const [error, setError] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${personalInfo.email}`
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const name = formData.name.trim()
    const email = formData.email.trim()
    const message = formData.message.trim()

    if (!name || !email || !message) {
      setError("Please fill in your name, email address, and message.")
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.")
      return
    }

    setError("")
    setSubmitted(true)
  }

  const mailtoHref = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${formData.name || "Visitor"}`
  )}&body=${encodeURIComponent(
    `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
  )}`

  return (
    <Section id="contact">
      <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left: Strong Editorial Headline & Direct Links */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-4">
            <h2 className="font-display text-3xl sm:text-4xl md:text-[2.625rem] font-bold tracking-[-0.03em] leading-[1.12] text-foreground">
              Have an Interesting Idea?
              <br />
              <span className="text-primary">Let&apos;s Build Something Intelligent.</span>
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed">
              Open to AI engineering collaborations, software product development, and impactful
              technical conversations.
            </p>
          </div>

          <div className="border-t border-border divide-y divide-border text-sm">
            <div className="py-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <Mail className="w-4 h-4 text-primary shrink-0" />
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="font-medium text-foreground hover:text-primary transition-colors truncate"
                >
                  {personalInfo.email}
                </a>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="p-1.5 rounded editorial-subtle text-muted-foreground hover:text-foreground cursor-pointer shrink-0"
                aria-label="Copy email address"
                title="Copy email address"
              >
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="py-4 flex items-center justify-between gap-3 text-foreground hover:text-primary transition-colors"
            >
              <span className="inline-flex items-center gap-3 font-medium">
                <LinkedinIcon className="w-4 h-4 text-primary" />
                <span>LinkedIn</span>
              </span>
              <ArrowUpRight className="w-4 h-4 text-muted-foreground" />
            </a>

            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="py-4 flex items-center justify-between gap-3 text-foreground hover:text-primary transition-colors"
            >
              <span className="inline-flex items-center gap-3 font-medium">
                <GithubIcon className="w-4 h-4 text-primary" />
                <span>GitHub</span>
              </span>
              <ArrowUpRight className="w-4 h-4 text-muted-foreground" />
            </a>
          </div>
        </div>

        {/* Right: Clean Minimal Contact Form */}
        <div className="lg:col-span-7 editorial-surface rounded-xl p-6 sm:p-8 shadow-editorial">
          {submitted ? (
            <div className="py-10 text-center space-y-4">
              <div className="w-11 h-11 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <h3 className="font-display text-xl font-bold text-foreground">
                Message Prepared
              </h3>
              <p className="text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
                Thank you, {formData.name}. Open your email client below to send directly to{" "}
                {personalInfo.email}.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-foreground text-background text-sm font-semibold"
                >
                  <Mail className="w-4 h-4" />
                  <span>Open in Mail App</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false)
                    setFormData({ name: "", email: "", message: "" })
                  }}
                  className="px-5 py-2.5 rounded-lg editorial-subtle text-sm font-semibold text-foreground cursor-pointer"
                >
                  Reset
                </button>
              </div>
            </div>
          ) : (
            <form className="space-y-5" onSubmit={handleSubmit} noValidate>
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-name"
                    className="text-xs font-medium text-muted-foreground block"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full rounded-lg editorial-subtle px-3.5 py-2.5 text-sm text-foreground placeholder:text-subtle focus:outline-none focus:ring-2 focus:ring-primary/30"
                  />
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-email"
                    className="text-xs font-medium text-muted-foreground block"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full rounded-lg editorial-subtle px-3.5 py-2.5 text-sm text-foreground placeholder:text-subtle focus:outline-none focus:ring-2 focus:ring-primary/30"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="text-xs font-medium text-muted-foreground block"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Share details about your project, role, or idea..."
                  className="w-full rounded-lg editorial-subtle px-3.5 py-2.5 text-sm text-foreground placeholder:text-subtle focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none"
                />
              </div>

              {error && (
                <p className="text-xs font-medium text-red-600 dark:text-red-400" role="alert">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full sm:w-auto px-6 py-3 rounded-lg bg-foreground text-background text-sm font-semibold inline-flex items-center justify-center gap-2 hover:opacity-90 transition-opacity cursor-pointer"
              >
                <span>Send Message</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          )}
        </div>
      </div>
    </Section>
  )
}
