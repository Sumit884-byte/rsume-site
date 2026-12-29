import type { GitHubProject } from "../types/content"

const ART = "/images/art"

export const art = {
  hero: `${ART}/hero-coder.webp`,
  brain: `${ART}/icon-brain.webp`,
  laptop: `${ART}/icon-laptop.webp`,
  robot: `${ART}/icon-robot.webp`,
  // Microsoft Fluent Emoji 3D (MIT, see covers/LICENSE-fluentui-emoji.txt)
  languages: `${ART}/icon-languages.webp`,
  data: `${ART}/icon-data.webp`,
  media: `${ART}/icon-media.webp`,
  games: `${ART}/icon-games.webp`,
  tools: `${ART}/icon-tools.webp`,
  floatCode: `${ART}/float-code.webp`,
  floatMoon: `${ART}/float-moon.webp`,
  floatCube: `${ART}/float-cube.webp`,
  floatBall: `${ART}/float-ball.webp`,
  floatCone: `${ART}/float-cone.webp`,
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
  // Composed from Microsoft Fluent Emoji 3D (MIT, see covers/LICENSE-fluentui-emoji.txt)
  "first-witness": "#c5abf0",
  "Re-entry": "#ffb894",
  "SlopDesk": "#8cc8f8",
  "calc-kit": "#a9e8bd",
  "Trishul": "#fde28a",
  "ctg_escalate": "#c5abf0",
  "hireability-platform": "#fdb0c8",
  "RepoRadar": "#8cc8f8",
  "gitube": "#ffb894",
  "blind-santa-gift-court": "#a9e8bd",
  "QPulse": "#c5abf0",
  "Lipwise": "#fdb0c8",
  "date_seriously": "#fde28a",
  "PromptPrune": "#a9e8bd",
  "Limbo": "#c5abf0",
  "BumpTrue": "#fdb0c8",
  "Rangoli": "#ffb894",
  "SafeMap": "#8cc8f8",
  "RecallLedger": "#fde28a",
  "summarize_pdfs": "#fde28a",
  "shadow-akhara": "#ffb894",
  "ProveCode": "#a9e8bd",
  "sigmaAgent": "#c5abf0",
  "Paypilot-AI": "#8cc8f8",
  "scrapwisest": "#fdb0c8",
  "AgentGuard": "#8cc8f8",
  "arka": "#fde28a",
  "kept": "#a9e8bd",
  "browser_agent": "#ffb894",
  "beautiful_3d_space": "#c5abf0",
  "dub_movie": "#fdb0c8",
  "linkedin_connection_bot": "#8cc8f8",
  "techfocus": "#a9e8bd",
  "hireability-prediction": "#c5abf0",
  "computer-history": "#fde28a",
  "tasty_noodles": "#ffb894",
  "battlebots-analytics": "#fdb0c8",
  "css-samosa-kitchen": "#a9e8bd",
  "charts": "#8cc8f8",
}

const repoName = (project: GitHubProject) => project.url.split("/").pop() ?? ""

/** Cover for a repo, or null so newly synced repos can fall back to an icon. */
export function getCover(project: GitHubProject) {
  const name = repoName(project)
  const color = COVERS[name]
  return color ? { src: `${ART}/covers/${name}.webp`, color } : null
}

/** Shown for a repo until it gets a cover of its own. */
export const fallbackIcon = art.laptop
