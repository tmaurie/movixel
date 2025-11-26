"use client"

import Link from "next/link"
import { Baloo_2 } from "next/font/google"
import { useI18n } from "@/lib/i18n"

const baloo = Baloo_2({
  weight: ["700"],
  subsets: ["latin"],
  variable: "--font-baloo"
})

export default function Home() {
  const { t } = useI18n()
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-[#0c0a1a] via-[#120f2a] to-[#0d0b20] text-foreground">
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-90">
        <div className="animate-pulse-slow absolute -left-32 -top-40 h-96 w-96 rounded-full bg-purple-500/30 blur-3xl" />
        <div className="animate-pulse-slower absolute right-[-10%] top-10 h-[28rem] w-[28rem] rounded-full bg-fuchsia-500/25 blur-3xl" />
        <div className="animate-pulse-slow absolute bottom-[-15%] left-1/4 h-80 w-80 rounded-full bg-indigo-400/25 blur-3xl" />
        <div className="animate-pulse-slower absolute right-1/3 top-1/3 h-40 w-40 rotate-12 rounded-full bg-emerald-400/20 blur-2xl" />
      </div>

      <div className="mx-auto flex min-h-[calc(100vh-160px)] max-w-6xl flex-col items-center justify-center px-4 py-16 lg:flex-row lg:items-center lg:justify-between gap-10">
        {/* Hero text */}
        <div className="max-w-2xl space-y-6 text-center lg:text-left">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-purple-300">Play daily</p>
          <h1 className={`${baloo.className} text-5xl font-bold leading-tight text-white sm:text-6xl drop-shadow-[0_8px_30px_rgba(0,0,0,0.4)]`}>
            MoviXel — guess the movie from playful pixels.
          </h1>
          <p className="text-lg text-neutral-200 sm:text-xl leading-8">
            {t("home.sub")}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <Link
              href="/play"
              className="rounded-full bg-gradient-to-r from-[#a855f7] via-[#7c3aed] to-[#22d3ee] px-8 py-3 text-base font-semibold text-neutral-950 shadow-lg shadow-fuchsia-400/40 transition transform hover:-translate-y-1 hover:shadow-xl hover:shadow-fuchsia-400/50"
            >
              {t("home.cta")}
            </Link>
            <Link
              href="/play"
              className="rounded-full border border-white/20 px-8 py-3 text-base font-semibold text-white/80 backdrop-blur transition hover:-translate-y-1 hover:border-purple-300/60 hover:text-white"
            >
              Learn the rules
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { label: "Tries", value: "6 per run", color: "from-fuchsia-400/30 to-transparent" },
              { label: "Languages", value: "EN / FR", color: "from-purple-400/30 to-transparent" },
              { label: "Powered by", value: "TMDB", color: "from-cyan-300/30 to-transparent" }
            ].map((item) => (
              <div
                key={item.label}
                className={`rounded-2xl border border-white/15 bg-white/5 p-4 text-left shadow-lg backdrop-blur-md transition transform hover:-translate-y-1 hover:shadow-xl hover:border-white/30`}
                style={{ backgroundImage: `linear-gradient(120deg, ${item.color})` }}
              >
                <p className="text-sm text-neutral-200">{item.label}</p>
                <p className="text-2xl font-bold text-white">{item.value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Visual preview */}
        <div className="relative w-full max-w-md">
          <div className="absolute -left-6 -top-6 h-16 w-16 rotate-6 rounded-2xl bg-gradient-to-br from-emerald-400 to-sky-500 blur-xl opacity-70" />
          <div className="relative overflow-hidden rounded-3xl border border-white/20 bg-white/10 p-6 shadow-2xl backdrop-blur-lg">
            <div className="flex items-center justify-between text-xs uppercase text-purple-200">
              <span className="rounded-full border border-fuchsia-400/40 bg-fuchsia-400/10 px-3 py-1">Pixel mode</span>
              <span className="rounded-full border border-white/20 px-3 py-1 text-white/80">Live preview</span>
            </div>
            <div className="mt-4 h-[320px] w-full rounded-2xl border border-white/15 bg-gradient-to-br from-black/60 via-neutral-900/70 to-black/40 p-4 shadow-inner">
              <div className="h-full w-full rounded-xl bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.12),transparent_35%),radial-gradient(circle_at_80%_30%,rgba(168,85,247,0.25),transparent_45%),radial-gradient(circle_at_50%_80%,rgba(56,189,248,0.2),transparent_40%)]" />
              <div className="pointer-events-none absolute inset-0 rounded-2xl border border-white/10" />
            </div>
            <div className="mt-4 flex items-center justify-between text-sm text-neutral-200">
              <span>Language: EN</span>
              <span className="text-fuchsia-300">Tries left: 6</span>
            </div>
          </div>
        </div>
      </div>

      {/* Steps / rules */}
      <div className="mx-auto max-w-6xl px-4 pb-16">
        <div className="rounded-3xl border border-white/15 bg-white/5 p-6 shadow-xl backdrop-blur-lg">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-fuchsia-300">How it works</p>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {[
              { title: "Pixelate", desc: t("home.rules.item2") },
              { title: "Guess", desc: "Use suggestions or type your answer" },
              { title: "Celebrate", desc: "Win and share your score!" }
            ].map((step, idx) => (
              <div
                key={step.title}
                className="rounded-2xl border border-white/10 bg-white/5 p-5 shadow-lg transition transform hover:-translate-y-1 hover:shadow-xl hover:border-white/30"
              >
                <div className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-purple-400 to-cyan-300 text-neutral-950 font-bold">
                  {idx + 1}
                </div>
                <h3 className="text-lg font-semibold text-white">{step.title}</h3>
                <p className="mt-2 text-sm text-neutral-200">{step.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-2xl border border-dashed border-fuchsia-400/40 bg-fuchsia-400/10 p-4 text-center text-sm text-fuchsia-200">
            Pixelate • Guess • Celebrate 🎉
          </div>
        </div>
      </div>
    </div>
  )
}
