import { useI18n } from '../i18n/useI18n'

export default function About() {
  const { t } = useI18n()
  return (
    <section id="about" tabIndex={-1} aria-labelledby="about-title">
      <h2 id="about-title"><span>~/</span>{t.nav.about.toLowerCase().replace(' ', '-')}</h2>
      <div className="bio">
        <div><p>{t.bio}</p><p>{t.outside}</p></div>
        <img src="/about-me.jpg" alt={t.photo} loading="lazy" width="665" height="1182" />
      </div>
    </section>
  )
}
