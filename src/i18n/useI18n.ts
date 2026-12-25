import { createContext, useContext } from 'react'
import type { Dict, Lang } from './translations'

export type I18nContextValue = {
  lang: Lang
  /** Dictionary for the active language. */
  t: Dict
  setLang: (lang: Lang) => void
  toggleLang: () => void
}

export const I18nContext = createContext<I18nContextValue | null>(null)

/** Access the active language and its dictionary. Must be used inside <I18nProvider>. */
export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext)
  if (!ctx) {
    throw new Error('useI18n must be used within an <I18nProvider>')
  }
  return ctx
}
