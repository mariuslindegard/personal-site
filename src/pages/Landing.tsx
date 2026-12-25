import { useState } from 'react'
import { useI18n } from '../i18n/useI18n'
import { type ProjectId, type SectionId } from '../i18n/translations'
import LocalClock from '../components/LocalClock'
import Commands from '../components/Commands'
import Processor from '../components/Processor'
import Network from '../components/Network'
import Projects from '../components/Projects'
import GitHub from '../components/GitHub'
import About from '../components/About'
import Socials from '../components/Socials'
import { GitHubIcon, LinkedInIcon, MailIcon } from '../components/Icons'
import { EMAIL, LINKEDIN } from '../lib/links'
import { GITHUB_PROFILE_URL } from '../lib/github'

const year = new Date().getFullYear()

export default function Landing() {
  const { t, lang, toggleLang } = useI18n()
  const [active, setActive] = useState<ProjectId | null>(null)
  const [preview, setPreview] = useState<ProjectId | null>(null)
  const [paused, setPaused] = useState(false)

  function navigate(id: SectionId | ProjectId) {
    const section = document.getElementById(id)
    if (section) {
      section.focus({ preventScroll: true })
      section.scrollIntoView({ block: 'start' })
      return
    }
    const project = id as ProjectId
    setActive(project)
    requestAnimationFrame(() => {
      const button = document.getElementById('toggle-' + project)
      button?.focus({ preventScroll: true })
      button?.scrollIntoView({ block: 'start' })
    })
  }

  return (
    <>
      <a className="skip" href="#projects">{t.skip}</a>
      <Network active={active} paused={paused} />
      <div className={paused ? "layout paused" : "layout"} id="home" tabIndex={-1}>
        <header className="top">
          <a className="mark" href="#home" aria-label={t.nav.home}><img src="/favicon.svg" alt="" /></a>
          <LocalClock label="Oslo" title={t.clock} />
          <div className="tools">
            <button className="lang" onClick={toggleLang} aria-label={t.language} title={t.language}>
              <span className={lang === 'en' ? 'current' : ''}>EN</span> / <span className={lang === 'no' ? 'current' : ''}>NO</span>
            </button>
            <Commands navigate={navigate} />
          </div>
        </header>
        <main>
          <div className="hero">
            <div className="identity">
              <h1>Marius Berg<br />Lindegård<span>.</span></h1>
              <p>{t.intro}</p>
              <div className="shortcuts">
                <a href={GITHUB_PROFILE_URL} aria-label="GitHub" title="GitHub"><GitHubIcon /></a>
                <a href={LINKEDIN} aria-label="LinkedIn" title="LinkedIn"><LinkedInIcon /></a>
                <a href={'mailto:' + EMAIL} aria-label={EMAIL} title={EMAIL}><MailIcon /></a>
              </div>
            </div>
            <Processor active={preview ?? active} />
          </div>
          <Projects active={active} onSelect={setActive} onPreview={setPreview} />
          <GitHub />
          <About />
          <Socials />
        </main>
        <footer>
          <span>© {year} Marius Berg Lindegård</span>
          <button className="motion" aria-label={paused ? t.play : t.pause} title={paused ? t.play : t.pause} onClick={() => setPaused(!paused)}>
            <svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d={paused ? 'M4 2v12l10-6z' : 'M3 2h3v12H3zM10 2h3v12h-3z'} /></svg>
          </button>
          <a href="#home" aria-label={t.top}>{t.top} ↑</a>
        </footer>
      </div>
    </>
  )
}
