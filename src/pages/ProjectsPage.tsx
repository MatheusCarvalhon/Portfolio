import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { Projects } from '../components/Projects'
import { portfolioData } from '../data/portfolioData'
import { useGitHubProfile } from '../hooks/useGitHubProfile'

const githubUsername = 'MatheusCarvalhon'

export function ProjectsPage() {
  const { state, retry } = useGitHubProfile(githubUsername)

  return (
    <>
      <Projects projects={portfolioData.projects} />
      <div className="container-shell pb-12">
        <Card className="flex flex-wrap items-center justify-between gap-4 p-5">
          <div>
            <h2 className="text-xl">GitHub</h2>
            <p className="muted text-sm" role="status">
              {state.status === 'loading' && 'Consultando o GitHub…'}
              {state.status === 'success' && `${state.repositories} repositórios públicos`}
              {state.status === 'error' && 'Não foi possível consultar o GitHub agora.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {state.status === 'error' && <Button className="button-secondary border" onClick={retry}>Tentar novamente</Button>}
            <a className="text-link" href={`https://github.com/${githubUsername}`} target="_blank" rel="noopener noreferrer">Ver perfil no GitHub</a>
          </div>
        </Card>
      </div>
    </>
  )
}
