"use client"

import Link from "next/link"
import { useI18n } from "@/lib/i18n"

export default function Home() {
  const { t } = useI18n()
  return (
    <div className="mx-auto flex min-h-[calc(100vh-160px)] max-w-5xl flex-col items-center justify-center px-4">
      <div className="grid gap-8 text-center md:text-left">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-emerald-400">Play daily</p>
          <h1 className="text-4xl font-bold tracking-tight text-neutral-50 sm:text-5xl">{t("home.headline")}</h1>
          <p className="text-lg text-neutral-300 sm:max-w-2xl">{t("home.sub")}</p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 md:justify-start">
          <Link
            href="/play"
            className="rounded-full bg-emerald-400 px-6 py-3 text-base font-semibold text-neutral-950 transition hover:bg-emerald-300"
          >
            {t("home.cta")}
          </Link>
          <span className="rounded-full border border-neutral-800 px-6 py-3 text-base font-semibold text-neutral-500">
            {t("nav.daily")}
          </span>
        </div>

        <div className="rounded-2xl border border-neutral-800 bg-neutral-900/80 px-6 py-5 text-left shadow-lg">
          <h2 className="text-lg font-semibold text-neutral-50">{t("home.rules.title")}</h2>
          <ul className="mt-3 space-y-2 text-sm text-neutral-300">
            <li>• {t("home.rules.item1")}</li>
            <li>• {t("home.rules.item2")}</li>
            <li>• {t("home.rules.item3")}</li>
            <li>• {t("home.rules.item4")}</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
