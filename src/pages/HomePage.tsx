import { Hero } from '../components/Hero'
import { Skills } from '../components/Skills'
import { Events } from '../components/Events'
import { Education } from '../components/Education'
import { portfolioData } from '../data/portfolioData'

export function HomePage() {
  const { profile, skills, events, education } = portfolioData
  return <>
    <Hero profile={profile} />
    <Skills skills={skills} />
    <Events events={events} />
    <Education education={education} />
  </>
}
