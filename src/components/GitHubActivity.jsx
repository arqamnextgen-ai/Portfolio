import { useState, useEffect } from "react"
import Section from "./Section"
import { ArrowUpRight } from "lucide-react"
import { personalInfo } from "../data/portfolioData"

export default function GitHubActivity() {
  const [repos, setRepos] = useState([])
  const [status, setStatus] = useState("loading")

  useEffect(() => {
    const controller = new AbortController()
    fetch(
      `https://api.github.com/users/${personalInfo.githubUsername}/repos?sort=updated&per_page=4`,
      { signal: controller.signal }
    )
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => {
        setRepos(Array.isArray(data) ? data.slice(0, 4) : [])
        setStatus("ready")
      })
      .catch((err) => {
        if (err?.name !== "AbortError") setStatus("fallback")
      })

    return () => controller.abort()
  }, [])

  return (
    <Section
      id="github"
      title="Open Source & Repositories"
      subtitle={`Public repositories on GitHub (@${personalInfo.githubUsername}).`}
    >
      {status === "loading" && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-28 rounded-lg editorial-subtle animate-pulse" />
          ))}
        </div>
      )}

      {status === "ready" && repos.length > 0 && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {repos.map((repo) => (
            <a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-surface rounded-lg p-5 flex flex-col justify-between gap-4 hover:border-border-strong transition-colors group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-display font-bold text-sm text-foreground group-hover:text-primary transition-colors truncate">
                    {repo.name}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                </div>
                <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                  {repo.description || "Public repository by Mohammed Arqam Nadeem."}
                </p>
              </div>
              <div className="flex items-center justify-between text-[11px] font-mono text-subtle pt-3 border-t border-border">
                <span>{repo.language || "Repository"}</span>
                <span>★ {repo.stargazers_count}</span>
              </div>
            </a>
          ))}
        </div>
      )}

      {(status === "fallback" || (status === "ready" && repos.length === 0)) && (
        <div className="editorial-surface rounded-lg p-6 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            Explore public repositories across AI, Java, Python, and full-stack software engineering.
          </p>
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
          >
            <span>github.com/{personalInfo.githubUsername}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      )}
    </Section>
  )
}
