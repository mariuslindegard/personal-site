import { useI18n } from '../i18n/useI18n'
import { GITHUB_PROFILE_URL } from '../lib/github'
import { EMAIL, LINKEDIN, INSTAGRAM } from '../lib/links'
import { ArrowUpRight } from './Icons'

export default function Socials() {
  const { t } = useI18n()
  return (
    <section id="socials" tabIndex={-1} aria-labelledby="contact-title">
      <h2 id="contact-title"><span>~/</span>{t.nav.socials.toLowerCase()}</h2>
      <div className="contacts">
        <a href={'mailto:' + EMAIL}>{EMAIL} <ArrowUpRight /></a>
        <a href={LINKEDIN}>LinkedIn <ArrowUpRight /></a>
        <a href={GITHUB_PROFILE_URL}>GitHub <ArrowUpRight /></a>
        <a href={INSTAGRAM}>Instagram <ArrowUpRight /></a>
      </div>
    </section>
  )
}
