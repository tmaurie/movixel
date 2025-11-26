"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { pixelizeImage } from "@/lib/pixelize"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from "@/components/ui/dialog"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Command, CommandEmpty, CommandGroup, CommandItem, CommandList } from "@/components/ui/command"
import { useI18n } from "@/lib/i18n"

type Movie = {
  title: string
  poster_path: string
}

const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY
const BASE_URL = "https://api.themoviedb.org/3"
const POSTER_BASE = "https://image.tmdb.org/t/p/w342"
const ratios = [60, 45, 30, 20, 10, 7, 1]
const MAX_TRIES = 6

export default function PlayPage() {
  const { t } = useI18n()
  const [movie, setMovie] = useState<Movie | null>(null)
  const [poster, setPoster] = useState<HTMLImageElement | null>(null)
  const [tries, setTries] = useState<string[]>([])
  const [search, setSearch] = useState("")
  const [results, setResults] = useState<Movie[]>([])
  const [loading, setLoading] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [dialog, setDialog] = useState(false)
  const [isWon, setIsWon] = useState(false)
  const [openCombo, setOpenCombo] = useState(false)

  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const inputRef = useRef<HTMLInputElement | null>(null)

  const language = useMemo(() => "en-US", [])

  const fetchRandomMovie = useCallback(async () => {
    if (!API_KEY) {
      console.warn("Missing TMDB API key (NEXT_PUBLIC_TMDB_API_KEY)")
      return
    }
    setLoaded(false)
    const randomPage = Math.floor(Math.random() * 5) + 1
    const randomItem = Math.floor(Math.random() * 19)

    const res = await fetch(`${BASE_URL}/movie/top_rated?api_key=${API_KEY}&page=${randomPage}&language=${language}`)
    if (!res.ok) {
      console.error("Failed to fetch TMDB")
      return
    }
    const data = await res.json()
    const selected: Movie = data.results[randomItem]
    setMovie(selected)

    const img = new Image(350, 500)
    img.src = `${POSTER_BASE}${selected.poster_path}`
    img.onload = () => {
      setPoster(img)
      setLoaded(true)
    }
  }, [language])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void fetchRandomMovie()
  }, [fetchRandomMovie])

  useEffect(() => {
    if (!canvasRef.current || !poster) return
    pixelizeImage(canvasRef.current, poster, ratios[tries.length])
  }, [poster, tries.length])

  const checkAnswer = () => {
    const value = inputRef.current?.value?.trim()
    if (!value || !movie || !API_KEY) return
    if (tries.includes(value) || tries.length >= MAX_TRIES) return

    if (movie.title !== value) {
      setTries((prev) => [...prev, value])
    } else {
      setIsWon(true)
    }

    const reachedLimit = tries.length + 1 >= MAX_TRIES || movie.title === value
    if (reachedLimit) {
      setDialog(true)
    }
    if (inputRef.current) inputRef.current.value = ""
    setSearch("")
    setOpenCombo(false)
  }

  const replay = () => {
    setDialog(false)
    setTries([])
    setIsWon(false)
    setResults([])
    fetchRandomMovie()
  }

  useEffect(() => {
    const handler = setTimeout(async () => {
      if (!API_KEY || !search) {
        setResults([])
        return
      }
      setLoading(true)
      const res = await fetch(
        `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(search)}&language=${language}`
      )
      if (res.ok) {
        const data = await res.json()
        setResults(data.results ?? [])
      }
      setLoading(false)
    }, 250)
    return () => clearTimeout(handler)
  }, [search, language])

  const apiMissing = !API_KEY

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-8 px-4 py-10">
      <div className="flex flex-col items-center gap-4">
        {!loaded ? (
          <div className="h-[500px] w-[350px] rounded-2xl border border-neutral-800 bg-neutral-900/70" />
        ) : (
          <canvas ref={canvasRef} className="h-[500px] w-[350px] rounded-2xl border border-neutral-800 bg-neutral-900" />
        )}
        <p className="text-sm text-neutral-400">
          {t("play.attempts")}: {tries.length} / {MAX_TRIES}
        </p>
      </div>

      <div className="mx-auto flex w-full max-w-xl flex-col gap-4">
        <div className="flex items-center justify-between text-sm text-neutral-400">
          <span>{t("play.type")}</span>
          {loading && <span className="text-xs text-neutral-500">{t("play.loading")}</span>}
        </div>
        <Popover
          open={openCombo && !!search && results.length > 0 && !apiMissing}
          onOpenChange={setOpenCombo}
        >
          <PopoverTrigger asChild>
            <div>
              <Input
                ref={inputRef}
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value)
                  setOpenCombo(true)
                }}
                onFocus={() => setOpenCombo(true)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") checkAnswer()
                }}
                placeholder={apiMissing ? t("play.missingKey") : t("play.placeholder")}
                disabled={apiMissing || tries.length >= MAX_TRIES}
                className="w-full border-neutral-800 bg-neutral-900 text-neutral-50"
              />
            </div>
          </PopoverTrigger>
          <PopoverContent className="w-[320px] p-0" align="start">
            <Command shouldFilter={false}>
              <CommandList>
                <CommandEmpty>
                  {apiMissing ? t("play.missingKey") : loading ? t("play.loading") : t("play.noResults")}
                </CommandEmpty>
                <CommandGroup>
                  {results.slice(0, 8).map((r, idx) => (
                    <CommandItem
                      key={`${r.title}-${idx}`}
                      value={r.title}
                      onSelect={(val) => {
                        if (inputRef.current) inputRef.current.value = val
                        setSearch(val)
                        setOpenCombo(false)
                        inputRef.current?.focus()
                      }}
                    >
                      {r.title}
                    </CommandItem>
                  ))}
                </CommandGroup>
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>

        <div className="flex items-center gap-3">
          <Button
            variant="default"
            className="bg-emerald-400 text-neutral-950 hover:bg-emerald-300"
            onClick={checkAnswer}
            disabled={apiMissing || tries.length >= MAX_TRIES}
          >
            {t("play.validate")}
          </Button>
          <Button variant="outline" onClick={replay}>
            {t("play.replay")}
          </Button>
          {apiMissing && <span className="text-xs text-red-300">{t("play.missingKey")}</span>}
        </div>

        <div className="flex flex-wrap gap-2">
          {tries.map((t) => (
            <Badge key={t} variant="outline" className="border-red-500/60 bg-red-500/10 text-red-200 line-through">
              {t}
            </Badge>
          ))}
        </div>
      </div>

      <Dialog open={dialog} onOpenChange={setDialog}>
        <DialogContent className="border-neutral-800 bg-neutral-950">
          <DialogHeader>
            <DialogTitle>{isWon ? t("play.dialog.win") : t("play.dialog.lose")}</DialogTitle>
            <DialogDescription>
              {t("play.dialog.movie")} <span className="text-emerald-400 font-semibold">{movie?.title}</span>
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="mt-2 flex gap-2">
            <Button onClick={replay} className="bg-emerald-400 text-neutral-950 hover:bg-emerald-300">
              Replay
            </Button>
            <Button variant="outline" onClick={() => setDialog(false)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
