import i18n from "i18next"
import { initReactI18next } from "react-i18next"
import LanguageDetector from "i18next-browser-languagedetector"

// Import translation files
import caTranslations from "./ca.json"
import enTranslations from "./en.json"
import esTranslations from "./es.json"

// Initialize i18n
const initI18n = async () => {
  if (!i18n.isInitialized) {
    try {
      await i18n
        .use(LanguageDetector)
        .use(initReactI18next)
        .init({
          fallbackLng: "en",
          supportedLngs: ["ca", "es", "en"],
          debug: false, // Disable debug mode
          interpolation: { 
            escapeValue: false,
            skipOnVariables: false
          },
          detection: {
            order: ['localStorage', 'navigator', 'htmlTag'],
            caches: ['localStorage'],
            lookupLocalStorage: 'i18nextLng',
          },
          resources: {
            ca: { translation: caTranslations },
            en: { translation: enTranslations },
            es: { translation: esTranslations },
          },
          // Add better fallback handling
          saveMissing: true,
          missingKeyHandler: (lng, ns, key, fallbackValue) => {
            console.warn(`Missing translation key: ${key} for language: ${lng}`);
            return fallbackValue;
          },
          // Ensure proper fallback
          fallbackNS: false,
          defaultNS: 'translation',
          ns: ['translation'],
        })
      
    } catch (error) {
      console.error('Failed to initialize i18n:', error);
      throw error;
    }
  }
  return i18n
}

export default i18n
export { initI18n }