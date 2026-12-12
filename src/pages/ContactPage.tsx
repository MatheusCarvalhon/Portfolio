import { Contact } from '../components/Contact'
import { portfolioData } from '../data/portfolioData'

export function ContactPage() {
  return <Contact socials={portfolioData.profile.socials} />
}
