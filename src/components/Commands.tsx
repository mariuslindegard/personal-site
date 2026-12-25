import { useEffect, useRef, useState } from 'react'
import { useI18n } from '../i18n/useI18n'
import { projects, sections, type ProjectId, type SectionId } from '../i18n/translations'
import { projectInfo } from '../lib/links'

type Destination = SectionId | ProjectId

export default function Commands({ navigate }: { navigate: (id: Destination) => void }) {
  const { t, toggleLang } = useI18n()
  const dialog = useRef<HTMLDialogElement>(null)
  const [query, setQuery] = useState('')
  const [cursor, setCursor] = useState(0)
  const commands = [
    ...sections.map(id => ({ id, name: t.nav[id], group: t.go })),
    ...projects.map(id => ({ id, name: projectInfo[id].name, group: t.nav.projects })),
    { id: 'language' as const, name: t.language, group: 'EN / NO' },
  ].filter(item => [item.id, item.name, item.group].join(' ').toLowerCase().includes(query.toLowerCase().trim()))

  function open() {
    setCursor(0)
    setQuery('')
    dialog.current?.showModal()
    dialog.current?.querySelector('input')?.focus()
  }

  useEffect(() => {
    function shortcut(e: KeyboardEvent) {
      if (e.key.toLowerCase() !== 'k' || !(e.metaKey || e.ctrlKey)) return
      if (e.target instanceof Element && e.target.closest('input,textarea,[contenteditable]')) return
      e.preventDefault()
      open()
    }
    window.addEventListener('keydown', shortcut)
    return () => window.removeEventListener('keydown', shortcut)
  }, [])

  function choose(id: Destination | 'language') {
    dialog.current?.close()
    if (id === 'language') toggleLang()
    else navigate(id)
  }

  return (
    <>
      <button className="trigger" aria-haspopup="dialog" aria-label={t.commands} onClick={open}>
        <span>{t.commands}</span>
        <kbd>{/Mac|iPhone|iPad/.test(navigator.platform) ? '⌘' : 'Ctrl'} K</kbd>
      </button>
      <dialog ref={dialog} className="palette" aria-label={t.commands}
        onClick={e => { if (e.target === dialog.current) dialog.current.close() }}>
        <div>
          <div className="search">
            <span aria-hidden="true">❯</span>
            <input type="text" role="combobox" autoComplete="off" spellCheck="false" aria-expanded="true"
              aria-controls="options" aria-activedescendant={commands[cursor]?.id && 'cmd-' + commands[cursor].id}
              aria-label={t.search} placeholder={t.search} value={query}
              onChange={e => { setQuery(e.target.value); setCursor(0) }}
              onKeyDown={e => {
                if (!commands.length || e.nativeEvent.isComposing) return
                if (e.key === 'Enter') {
                  e.preventDefault()
                  choose(commands[cursor].id)
                } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                  e.preventDefault()
                  const next = (cursor + (e.key === 'ArrowDown' ? 1 : -1) + commands.length) % commands.length
                  setCursor(next)
                  document.getElementById('cmd-' + commands[next].id)?.scrollIntoView({ block: 'nearest' })
                }
              }} />
            <button aria-label={t.close} onClick={() => dialog.current?.close()}>Esc</button>
          </div>
          <div id="options" role="listbox" aria-label={t.commands}>
            {commands.map(({ id, name, group }, i) => (
              <button key={id} id={'cmd-' + id} role="option" aria-selected={cursor === i} tabIndex={-1}
                onPointerMove={() => setCursor(i)} onClick={() => choose(id)}>
                <span>{name}</span><small>{group}</small>
              </button>
            ))}
          </div>
          {!commands.length && <p role="status">{t.noMatch}</p>}
        </div>
      </dialog>
    </>
  )
}
