import { useEffect, useState } from 'react'
import { fetchGitHubProfile } from '../services/api'

type ProfileState = { status: 'loading' | 'error' } | { status: 'success'; repositories: number }

export function useGitHubProfile(username: string) {
  const [state, setState] = useState<ProfileState>({ status: 'loading' })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    fetchGitHubProfile(username, controller.signal)
      .then((profile) => {
        if (!controller.signal.aborted) setState({ status: 'success', repositories: profile.public_repos })
      })
      .catch(() => {
        if (!controller.signal.aborted) setState({ status: 'error' })
      })

    return () => controller.abort()
  }, [username, attempt])

  function retry() {
    setState({ status: 'loading' })
    setAttempt((current) => current + 1)
  }

  return { state, retry }
}
