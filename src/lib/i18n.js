import i18n from 'i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import { initReactI18next } from 'react-i18next'
import { defaultLanguage, languages } from '@/config/languages'
import en from '@/locales/en.json'
import fr from '@/locales/fr.json'
export const resources = { en: { translation: en }, fr: { translation: fr } }
void i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: defaultLanguage,
    supportedLngs: languages.map((l) => l.code),
    nonExplicitSupportedLngs: true,
    interpolation: { escapeValue: false },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
      lookupLocalStorage: 'lang',
    },
  })
// Keep <html lang> in sync (accessibility + SEO)
const syncHtmlLang = (lng) => {
  document.documentElement.lang = lng.split('-')[0]
}
syncHtmlLang(i18n.language)
i18n.on('languageChanged', syncHtmlLang)
export default i18n
