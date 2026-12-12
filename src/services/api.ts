interface GitHubProfile {
  public_repos: number
}

export async function fetchGitHubProfile(username: string, signal: AbortSignal): Promise<GitHubProfile> {
  const response = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, { signal })
  if (!response.ok) throw new Error(`GitHub retornou HTTP ${response.status}.`)

  const profile: unknown = await response.json()
  if (typeof profile !== 'object' || profile === null || !('public_repos' in profile) ||
      typeof profile.public_repos !== 'number' || !Number.isInteger(profile.public_repos) || profile.public_repos < 0) {
    throw new Error('Resposta inesperada da API do GitHub.')
  }
  return { public_repos: profile.public_repos }
}
