export type Lang = 'en' | 'no'
export const sections = ['home', 'projects', 'github', 'about', 'socials'] as const
export type SectionId = (typeof sections)[number]
export const projects = ['lectilo', 'vivolab', 'kichat'] as const
export type ProjectId = (typeof projects)[number]

type Showcase = {
  summary: string
  body: string
  preview: string
}

export type Dict = {
  nav: Record<SectionId, string>
  projects: Record<ProjectId, Showcase>
  intro: string
  clock: string
  commands: string
  go: string
  search: string
  noMatch: string
  close: string
  language: string
  visit: string
  latest: string
  cached: string
  bio: string
  outside: string
  photo: string
  pause: string
  play: string
  top: string
  skip: string
}

const en: Dict = {
  nav: { home: 'Home', projects: 'Projects', github: 'GitHub', about: 'About me', socials: 'Contact' },
  intro: 'I build software and automate the parts I’d rather not do twice.',
  clock: 'Local time in Oslo',
  commands: 'Commands',
  go: 'Go to',
  search: 'Search commands…',
  noMatch: 'No matches. Try a project name.',
  close: 'Close',
  language: 'Switch to Norwegian',
  visit: 'Visit site',
  latest: 'Recently updated repositories',
  cached: 'Showing a saved snapshot. GitHub is unavailable.',
  bio: 'I like taking systems apart to see how they work. I’m especially drawn to logistics, from the way a parcel moves through a warehouse to the way a request travels through a network.',
  outside: 'Away from the keyboard, you’ll usually find me out hiking or riding my motorcycle.',
  photo: 'Marius outdoors with a backpack',
  pause: 'Pause background motion',
  play: 'Resume background motion',
  top: 'Back to top',
  skip: 'Skip to projects',
  projects: {
    lectilo: {
      summary: 'Study planner for students',
      body: 'I built Lectilo to keep a semester in one place. Each course brings together its reading list, timetable and notes, so you can pick up on the web where you left off on your iPad or iPhone.',
      preview: 'Illustration of an open book and a course reading list',
    },
    vivolab: {
      summary: 'Workout and habit tracking',
      body: 'Vivolab brings workout routines and everyday habits into one training log. An AI coach helps you review your progress and plan your next session.',
      preview: 'Illustration of a week of activity and a pulse trace',
    },
    kichat: {
      summary: 'AI customer support',
      body: 'KI Chat answers customer questions using the information already on a company’s website. The team can review conversations, follow up on leads and manage bookings in one place.',
      preview: 'Screenshot of the KI Chat website',
    },
  },
}

const no: Dict = {
  nav: { home: 'Hjem', projects: 'Prosjekter', github: 'GitHub', about: 'Om meg', socials: 'Kontakt' },
  intro: 'Jeg lager programvare og automatiserer det jeg helst slipper å gjøre to ganger.',
  clock: 'Lokal tid i Oslo',
  commands: 'Kommandoer',
  go: 'Gå til',
  search: 'Søk i kommandoer…',
  noMatch: 'Ingen treff. Prøv navnet på et prosjekt.',
  close: 'Lukk',
  language: 'Bytt til engelsk',
  visit: 'Besøk nettstedet',
  latest: 'Nylig oppdaterte kodebaser',
  cached: 'Viser en lagret kopi. GitHub er utilgjengelig.',
  bio: 'Jeg liker å plukke fra hverandre systemer for å forstå hvordan de virker. Jeg er særlig opptatt av logistikk, fra veien en pakke tar gjennom et lager til hvordan en forespørsel finner fram i et nettverk.',
  outside: 'Når jeg tar fri fra skjermen, er jeg gjerne på tur i fjellet eller ute på motorsykkelen.',
  photo: 'Marius på tur med ryggsekk',
  pause: 'Sett bakgrunnsanimasjonen på pause',
  play: 'Start bakgrunnsanimasjonen igjen',
  top: 'Til toppen',
  skip: 'Hopp til prosjekter',
  projects: {
    lectilo: {
      summary: 'Studieplanlegger for studenter',
      body: 'Jeg laget Lectilo for å samle hele semesteret på ett sted. Hvert emne har sin egen pensumliste, timeplan og notater. Du kan fortsette på nett der du slapp på iPad eller iPhone.',
      preview: 'Illustrasjon av en åpen bok og en pensumliste',
    },
    vivolab: {
      summary: 'Trening og vaner',
      body: 'Vivolab samler treningsprogrammer og daglige vaner i én logg. En KI-trener hjelper deg med å følge med på framgangen og planlegge neste økt.',
      preview: 'Illustrasjon av en uke med aktivitet og en pulskurve',
    },
    kichat: {
      summary: 'Kundeservice med KI',
      body: 'KI Chat svarer på spørsmål fra kunder med utgangspunkt i innholdet på bedriftens nettside. Teamet kan lese samtaler, følge opp mulige kunder og håndtere bestillinger på ett sted.',
      preview: 'Skjermbilde av nettstedet til KI Chat',
    },
  },
}

export const dictionaries = { en, no }
