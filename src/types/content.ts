export interface GitHubProject {
  title: string
  description: string[]
  tags: string[]
  languages?: string[]
  url: string
  liveUrl?: string
  videoUrl?: string
  stars: number
  updatedAt: string
  source: "github"
}

export interface AutoContent {
  syncedAt: string
  githubUsername: string
  linkedinUsername: string
  profileImage: string
  projects: GitHubProject[]
}
