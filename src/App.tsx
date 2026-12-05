import { I18nProvider } from './i18n/I18nContext'
import { DASHBOARD_URL } from './lib/links'
import Landing from './pages/Landing'

// Old links to /dashboard should land on the deployed personal dashboard.
if (typeof window !== 'undefined' && window.location.pathname.startsWith('/dashboard')) {
  window.location.replace(DASHBOARD_URL)
}

export default function App() {
  return (
    <I18nProvider>
      <Landing />
    </I18nProvider>
  )
}
