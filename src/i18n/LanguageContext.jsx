import { createContext, useContext, useEffect, useState } from 'react'
import { translations, LANGUAGES } from './translations'

const LanguageContext = createContext(null)
const STORAGE_KEY = 'portfolio-lang'

const OG_LOCALES = { en: 'en_US', ru: 'ru_RU', kz: 'kk_KZ' }

function setMeta(selector, content) {
  document.querySelector(selector)?.setAttribute('content', content)
}

function detectDefault() {
  const stored = localStorage.getItem(STORAGE_KEY)
  if (LANGUAGES.includes(stored)) return stored

  const nav = navigator.language?.slice(0, 2).toLowerCase()
  if (nav === 'ru') return 'ru'
  if (nav === 'kk') return 'kz'
  return 'en'
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(detectDefault)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, lang)
    document.documentElement.lang = lang === 'kz' ? 'kk' : lang

    const { title, description } = translations[lang].meta
    document.title = title
    setMeta('meta[name="description"]', description)
    setMeta('meta[property="og:title"]', title)
    setMeta('meta[property="og:description"]', description)
    setMeta('meta[name="twitter:title"]', title)
    setMeta('meta[name="twitter:description"]', description)
    setMeta('meta[property="og:locale"]', OG_LOCALES[lang])
  }, [lang])

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: translations[lang] }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
