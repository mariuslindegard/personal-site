import { useEffect, useState } from 'react'
import { useI18n } from '../i18n/useI18n'
import { fetchGitHub, GITHUB_FALLBACK, GITHUB_PROFILE_URL, languageColor } from '../lib/github'
import { ArrowUpRight } from './Icons'

export default function GitHub() {
  const { t, lang } = useI18n()
  const [feed, setFeed] = useState(GITHUB_FALLBACK)
  const [loaded, setLoaded] = useState(false)
  const date = new Intl.DateTimeFormat(lang === 'no' ? 'nb' : 'en-GB', {
    day: 'numeric', month: 'short', year: 'numeric',
  })

  useEffect(() => {
    const controller = new AbortController()
    fetchGitHub(controller.signal).then(result => {
      setFeed(result)
      setLoaded(true)
    }).catch(() => {
      if (!controller.signal.aborted) setLoaded(true)
    })
    return () => controller.abort()
  }, [])

  return (
    <section id="github" tabIndex={-1} aria-labelledby="gh-title">
      <div className="section-head">
        <h2 id="gh-title"><span>~/</span>github</h2>
        <a href={GITHUB_PROFILE_URL}>@{feed.profile.login} <ArrowUpRight /></a>
      </div>
      <ul aria-label={t.latest}>
        {feed.repos.slice(0, 3).map(repo =>
          <li key={repo.name}>
            <a className="repo" href={repo.html_url}>
              <span className="repo-name">
                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <circle cx="5" cy="4" r="2"/><circle cx="5" cy="16" r="2"/><circle cx="15" cy="4" r="2"/>
                  <path d="M5 6v8m0-1c0-6 10 0 10-7"/>
                </svg>
                {repo.name}
              </span>
              <span className="repo-lang">{repo.language && <i style={{ backgroundColor: languageColor(repo.language) }} />}{repo.language}</span>
              <time dateTime={repo.pushed_at}>{date.format(new Date(repo.pushed_at))}</time>
              <ArrowUpRight />
            </a>
          </li>
        )}
      </ul>
      {loaded && !feed.live && <small className="cached">{t.cached}</small>}
    </section>
  )
}
