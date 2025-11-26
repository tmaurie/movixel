"use client"

import { createContext, useContext, useState, ReactNode } from "react"

type Locale = "en" | "fr"

type Dict = Record<string, string>

const translations: Record<Locale, Dict> = {
  en: {
    "nav.play": "Play",
    "nav.daily": "Daily (soon)",
    "home.cta": "Play now",
    "home.headline": "Guess the movie from pixelated posters.",
    "home.sub": "You have 6 tries to find the movie title. Each wrong guess reveals a sharper poster.",
    "home.rules.title": "Rules",
    "home.rules.item1": "6 attempts to find the movie.",
    "home.rules.item2": "Each attempt sharpens the pixelated poster.",
    "home.rules.item3": "Quick search powered by TMDB.",
    "home.rules.item4": "English or French.",
    "play.attempts": "Attempts",
    "play.type": "Type or pick a title",
    "play.placeholder": "Type a movie title",
    "play.missingKey": "Set NEXT_PUBLIC_TMDB_API_KEY to play",
    "play.loading": "Loading...",
    "play.noResults": "No results",
    "play.validate": "Validate",
    "play.replay": "Replay",
    "play.dialog.win": "WELL DONE!",
    "play.dialog.lose": "LOST!",
    "play.dialog.movie": "The movie was"
  },
  fr: {
    "nav.play": "Jouer",
    "nav.daily": "Daily (bientôt)",
    "home.cta": "Jouer",
    "home.headline": "Devine le film à partir d’affiches pixelisées.",
    "home.sub": "Tu as 6 essais pour trouver le titre. Chaque erreur affine l’affiche.",
    "home.rules.title": "Règles",
    "home.rules.item1": "6 tentatives pour trouver le film.",
    "home.rules.item2": "Chaque tentative rend l’affiche plus nette.",
    "home.rules.item3": "Recherche rapide via TMDB.",
    "home.rules.item4": "Anglais ou Français.",
    "play.attempts": "Essais",
    "play.type": "Tape ou choisis un titre",
    "play.placeholder": "Saisis un titre de film",
    "play.missingKey": "Définis NEXT_PUBLIC_TMDB_API_KEY pour jouer",
    "play.loading": "Chargement...",
    "play.noResults": "Aucun résultat",
    "play.validate": "Valider",
    "play.replay": "Rejouer",
    "play.dialog.win": "BRAVO !",
    "play.dialog.lose": "PERDU !",
    "play.dialog.movie": "Le film était"
  }
}

type I18nContextType = {
  locale: Locale
  setLocale: (loc: Locale) => void
  t: (key: string) => string
}

const I18nContext = createContext<I18nContextType | undefined>(undefined)

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>("en")
  const t = (key: string) => translations[locale][key] ?? key
  return <I18nContext.Provider value={{ locale, setLocale, t }}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error("useI18n must be used within I18nProvider")
  return ctx
}
