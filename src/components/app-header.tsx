"use client"

import Link from "next/link"
import { LocaleSwitch } from "@/components/locale-switch"
import { ThemeToggle } from "@/components/theme-toggle"
import { useI18n } from "@/lib/i18n"

export function AppHeader() {
  const { t } = useI18n()
  return (
    <header className="sticky top-0 z-20 border-b border-neutral-800 bg-neutral-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-lg font-semibold tracking-tight text-emerald-400">
          MoviXel
        </Link>
        <nav className="flex items-center gap-3 text-sm text-neutral-200">
          <Link href="/play" className="hover:text-emerald-300 transition-colors">
            {t("nav.play")}
          </Link>
          <span className="inline-flex items-center rounded-full border border-neutral-800 px-3 py-1 text-neutral-500">
            {t("nav.daily")}
          </span>
          <LocaleSwitch />
          <ThemeToggle />
        </nav>
      </div>
    </header>
  )
}
