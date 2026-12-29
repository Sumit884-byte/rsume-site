import type { GitHubProject } from "../types/content"

const ART = "/images/art"

export const art = {
  hero: `${ART}/hero-coder.webp`,
  brain: `${ART}/icon-brain.webp`,
  laptop: `${ART}/icon-laptop.webp`,
  robot: `${ART}/icon-robot.webp`,
  cloud: `${ART}/icon-cloud.webp`,
  owl: `${ART}/icon-owl.webp`,
  rocket: `${ART}/icon-rocket.webp`,
} as const

/** Repos with their own cover; `color` matches the cover's background. */
const COVERS: Record<string, string> = {
  "rubble-lab": "#feb896",
  "cutover": "#88c6f5",
  "jadoo_studio": "#c1a8eb",
  "mirror-world-robots": "#acefbf",
  "vibebuddy": "#fde68e",
  "echopulse": "#fdb5be",
  "spotpulse": "#fee28a",
  "agent-canary": "#94cefb",
  "flashpay": "#b0eac5",
  "garam-godi": "#caaeea",
  "SoundBrush": "#fdb790",
  "memora": "#fdaecb",
  youtube_bulk_downloader: "#ffb083",
  air_pen: "#6fb4fb",
  automations: "#86d9a5",
  stock_analyzer: "#ffe07a",
  threejs_demo: "#c3a0f5",
  gmail_notifier: "#ffa3c4",
}

const repoName = (project: GitHubProject) => project.url.split("/").pop() ?? ""

/** Cover for a repo, or null so newly synced repos can fall back to an icon. */
export function getCover(project: GitHubProject) {
  const name = repoName(project)
  const color = COVERS[name]
  return color ? { src: `${ART}/covers/${name}.webp`, color } : null
}

export function getFallbackIcon(project: GitHubProject) {
  return repoName(project) === "arka" ? art.cloud : art.laptop
}
