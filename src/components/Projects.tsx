import { useI18n } from '../i18n/useI18n'
import { projects, type ProjectId } from '../i18n/translations'
import { projectInfo } from '../lib/links'
import { ArrowUpRight } from './Icons'

function Emblem({ id }: { id: ProjectId }) {
  return (
    <svg className="emblem" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {id === 'lectilo' && <path d="M12 6C10 4 6 4 2 4v14c4 0 8 0 10 2 2-2 6-2 10-2V4c-4 0-8 0-10 2v14" />}
      {id === 'vivolab' && <path d="M1 13h5l3.4-10 5 18L18 10l2 3h3" />}
      {id === 'kichat' && <><path d="M21.5 11.5a9.5 9 0 0 1-13 8.35L3 21l1.3-4a9.5 9 0 1 1 17.2-5.5z"/><path d="M8 11.5h.2m3.7 0h.2m3.7 0h.2" strokeWidth="2.2" /></>}
    </svg>
  )
}

type Props = { active: ProjectId | null; onSelect: (id: ProjectId | null) => void; onPreview: (id: ProjectId | null) => void }

export default function Projects({ active, onSelect, onPreview }: Props) {
  const { t } = useI18n()
  return (
    <section id="projects" tabIndex={-1} aria-labelledby="project-title">
      <h2 id="project-title"><span>~/</span>{t.nav.projects.toLowerCase()}</h2>
      {projects.map(id => {
        const expanded = active === id
        const item = projectInfo[id]
        const details = t.projects[id]
        return (
          <article className={'project ' + id} key={id}>
            <h3>
              <button id={'toggle-' + id} aria-expanded={expanded} aria-controls={'detail-' + id}
                onPointerEnter={e => { if (e.pointerType === 'mouse') onPreview(id) }}
                onPointerLeave={() => onPreview(null)}
                onFocus={e => { if (e.target.matches(':focus-visible')) onPreview(id) }}
                onBlur={() => onPreview(null)}
                onClick={() => { onPreview(null); onSelect(expanded ? null : id) }}>
                <span className="tile"><Emblem id={id} /></span>
                <span className="project-name">{item.name}</span>
                <span className="summary">{details.summary}</span>
                <span className="plus" aria-hidden="true" />
              </button>
            </h3>
            <div id={'detail-' + id} className="drawer" inert={!expanded} aria-hidden={!expanded}>
              <div>
                <div className="showcase">
                  <img src={id === 'kichat' ? '/kichat-preview.jpg' : '/' + id + '.svg'} alt={details.preview} />
                  <div>
                    <p>{details.body}</p>
                    <ul>{item.tech.map(name => <li key={name}>{name}</li>)}</ul>
                    {'url' in item && <a href={item.url}>{t.visit} <ArrowUpRight /></a>}
                  </div>
                </div>
              </div>
            </div>
          </article>
        )
      })}
    </section>
  )
}
