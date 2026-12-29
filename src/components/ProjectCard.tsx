import { Star } from "lucide-react"
import { motion, type HTMLMotionProps } from "framer-motion"
import type { GitHubProject } from "../types/content"
import { getCover, getFallbackIcon } from "../config/art"

/** Written by the sync script for repos that have no description. */
const PLACEHOLDER_DESCRIPTION = "Open-source project hosted on GitHub."

const CARD_GRADIENTS = [
  "project-card--pink",
  "project-card--blue",
  "project-card--green",
] as const

type ProjectCardProps = {
  project: GitHubProject
  index?: number
} & HTMLMotionProps<"a">

export default function ProjectCard({ project, index = 0, ...motionProps }: ProjectCardProps) {
  const cover = getCover(project)
  const languages = project.languages ?? []
  const description = project.description.join(" ")
  const gradient = CARD_GRADIENTS[index % CARD_GRADIENTS.length]

  return (
    <motion.a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`glass-card project-card ${gradient}`}
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 260, damping: 18 }}
      {...motionProps}
    >
      <div className="project-card__cover">
        <img
          src={cover?.src ?? getFallbackIcon(project)}
          alt=""
          loading="lazy"
          className={cover ? "project-card__cover-img" : "project-card__cover-icon"}
          width={502}
          height={502}
        />
      </div>

      <div className="project-card__top">
        <h3 className="project-card__title">{project.title}</h3>
        <span className="project-card__stars" aria-label={`${project.stars} stars`}>
          <Star className={`w-3 h-3 ${project.stars > 0 ? "fill-[#ffd93d] text-[#ffd93d]" : "text-[#636e72]/35"}`} />
          {project.stars}
        </span>
      </div>

      {description !== PLACEHOLDER_DESCRIPTION && <p className="project-card__desc">{description}</p>}

      <div className="project-card__meta">
        {languages.length > 0 && (
          <div className="project-card__pills" aria-label="Languages used">
            {languages.map((language) => (
              <span key={language} className="project-card__pill project-card__pill--lang">
                {language}
              </span>
            ))}
          </div>
        )}
        {project.tags.length > 0 && (
          <div className="project-card__pills" aria-label="Repository topics">
            {project.tags.map((tag) => (
              <span key={tag} className="project-card__pill project-card__pill--tag">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.a>
  )
}
