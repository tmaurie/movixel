"use client"

import Link from "next/link"
import { LocaleSwitch } from "@/components/locale-switch"
import { useI18n } from "@/lib/i18n"

export function AppHeader() {
  const { t } = useI18n()
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-[#0b0b1a]/80 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 text-foreground">
        <Link href="/" className="text-lg font-semibold tracking-tight text-emerald-400">
          MoviXel
        </Link>
        <nav className="flex items-center gap-3 text-sm text-[#dcd7ff]">
          <Link href="/play" className="text-white transition-colors hover:text-emerald-300">
            {t("nav.play")}
          </Link>
          <span className="inline-flex items-center rounded-full border border-white/10 px-3 py-1 text-[#bfb8ff]">
            {t("nav.daily")}
          </span>
          <LocaleSwitch />
        </nav>
      </div>
    </header>
  )
}
