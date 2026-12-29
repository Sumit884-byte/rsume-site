import { useMemo, useState } from "react"
import { ExternalLink } from "lucide-react"
import { motion } from "framer-motion"
import type { GitHubProject } from "../types/content"
import { ARKA_REPO } from "../config/arka"
import { getCover } from "../config/art"
import { CATEGORIES, getCategories, type Category } from "../config/categories"
import ProjectCard from "./ProjectCard"

const INITIAL_COUNT = 12

type ProjectsSectionProps = {
  projects: GitHubProject[]
  githubUsername: string
  syncedAt: string
}

function formatSyncedAt(iso: string) {
  return new Date(iso).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  })
}

export default function ProjectsSection({ projects, githubUsername, syncedAt }: ProjectsSectionProps) {
  const [showAll, setShowAll] = useState(false)
  const [category, setCategory] = useState<Category | null>(null)
  // Illustrated projects lead; each group keeps its incoming (newest first) order.
  const ordered = useMemo(() => {
    const isFeatured = (p: GitHubProject) => p.url === ARKA_REPO || getCover(p) !== null
    return [...projects.filter(isFeatured), ...projects.filter((p) => !isFeatured(p))]
  }, [projects])
  const filters = useMemo(
    () =>
      [null, ...CATEGORIES]
        .map((value) => ({
          value,
          count: value ? projects.filter((p) => getCategories(p).includes(value)).length : projects.length,
        }))
        .filter(({ count }) => count > 0),
    [projects],
  )
  const matching = category ? ordered.filter((p) => getCategories(p).includes(category)) : ordered
  const visible = showAll ? matching : matching.slice(0, INITIAL_COUNT)

  if (projects.length === 0) return null

  return (
    <section id="all-projects" className="projects-dock pointer-events-auto" aria-labelledby="all-projects-title">
      <motion.div
        className="glass-card projects-dock__shell rounded-[28px] p-5 md:p-6"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.55, ease: "easeOut" }}
      >
        <div className="projects-dock__header">
          <div>
            <p className="projects-dock__eyebrow">Mission log</p>
            <h2 id="all-projects-title" className="section-title !mb-0">
              ALL PROJECTS
            </h2>
            <p className="projects-dock__sync">
              Synced from{" "}
              <a
                href={`https://github.com/${githubUsername}`}
                target="_blank"
                rel="noopener noreferrer"
                className="projects-dock__sync-link"
              >
                @{githubUsername}
              </a>{" "}
              · {formatSyncedAt(syncedAt)}
            </p>
          </div>
          <a
            href={`https://github.com/${githubUsername}`}
            target="_blank"
            rel="noopener noreferrer"
            className="projects-dock__github-link"
          >
            GitHub
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="project-filters" role="group" aria-label="Filter projects by category">
          {filters.map(({ value, count }) => (
            <button
              key={value ?? "all"}
              type="button"
              className="project-filter"
              aria-pressed={category === value}
              aria-controls="projects-grid"
              onClick={() => {
                setCategory(value)
                setShowAll(false)
              }}
            >
              {value ?? "All"} <span className="project-filter__count">{count}</span>
            </button>
          ))}
        </div>
        <p className="sr-only" role="status">
          Showing {visible.length} of {matching.length} {category ?? ""} projects
        </p>

        <div id="projects-grid" className="projects-grid">
          {visible.map((project, i) => (
            <ProjectCard
              key={project.url}
              project={project}
              index={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: (i % 4) * 0.05 }}
            />
          ))}
        </div>

        {matching.length > INITIAL_COUNT && (
          <button
            type="button"
            className="clay-btn projects-dock__toggle"
            aria-expanded={showAll}
            aria-controls="projects-grid"
            onClick={() => setShowAll((open) => !open)}
          >
            {showAll ? "Show fewer" : `Show all ${matching.length} projects`}
          </button>
        )}
      </motion.div>
    </section>
  )
}
