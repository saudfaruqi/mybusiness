'use client'

// components/FilmSection.tsx
//
// The 30-second brand film, as its own homepage band.
//
// DELIBERATELY NOT A HERO BACKGROUND VIDEO:
//
//  1. LCP. The hero is the largest contentful paint on the homepage. Putting
//     a ~2MB video behind it makes the whole page wait on it, which would
//     undo the Core Web Vitals work done alongside the crawl fixes.
//
//  2. Sound. Browsers block autoplay with audio, without exception. A hero
//     background video is permanently muted, so the film's music would never
//     play on the site. Click-to-play is the only way anyone ever hears it.
//
//  3. Bandwidth. preload="none" means the file transfers only when someone
//     actually presses play. The origin rate-limits above roughly two
//     requests a second, so 2MB on every homepage load is exactly the
//     behaviour that turns a traffic spike into dropped connections.
//
// Placement: between "How it works" and "Join 2,000+ UK businesses" on
// app/page.tsx — after the offer is understood, before the proof.

import { useRef, useState } from 'react'
import { Play } from 'lucide-react'
import Reveal from './ui/Reveal'

export default function FilmSection() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [started, setStarted] = useState(false)

  const start = () => {
    setStarted(true)
    // The element only gets a src once the user asks for it, so nothing is
    // fetched on page load. load() is needed because preload is "none".
    const v = videoRef.current
    if (!v) return
    v.load()
    v.play().catch(() => {
      // Autoplay policy or a codec refusal — leave the controls visible
      // rather than failing silently with a black box.
      setStarted(true)
    })
  }

  // Layout (9 Dec 2026): white band, words on the left and the film in a
  // rounded frame on the right. The play control is a pill in the top-left
  // corner so it never sits on top of the poster's own words.
  return (
    <section aria-labelledby="film-heading" className="bg-white px-5 py-14 sm:px-8 sm:py-20 lg:py-28">
      <div className="mx-auto grid max-w-site items-center gap-10 lg:grid-cols-[38%_1fr] lg:gap-14">
        <div>
          <h2 id="film-heading" className="text-display-lg font-black leading-[1.02] text-ink">
            Everything we do, in 30 seconds.
          </h2>
          <p className="mt-5 max-w-[40ch] text-lg leading-relaxed text-ink-muted">
            Energy, insurance, waste and broadband, benchmarked in one comparison instead of twelve phone calls.
          </p>
        </div>

        {/* Fixed aspect ratio box: the poster and the video occupy identical
            space, so swapping them causes no layout shift. */}
        <Reveal className="relative aspect-video w-full overflow-hidden rounded-3xl bg-brand-dark">
          {!started && (
            <button
              type="button"
              onClick={start}
              aria-label="Play the mybusinessdeals film, 30 seconds"
              className="group absolute inset-0 z-10 h-full w-full cursor-pointer"
            >
              {/* Plain <img>: the static export disables next/image resizing,
                  so the responsive WebP sizes are supplied by hand. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/mbd-film-poster-1280.webp"
                srcSet="/mbd-film-poster-800.webp 800w, /mbd-film-poster-1280.webp 1280w"
                sizes="(min-width: 1024px) 60vw, 100vw"
                width={1280}
                height={720}
                alt=""
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <span className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-brand-deep/50 to-transparent" />
              <span className="absolute left-4 top-4 flex items-center gap-3 rounded-full bg-cream py-2 pl-2 pr-5 text-[15px] font-bold text-brand-deep transition-transform duration-300 group-hover:scale-105 sm:left-6 sm:top-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-deep text-cream">
                  <Play size={18} strokeWidth={2.4} className="ml-0.5" aria-hidden="true" />
                </span>
                Watch the film · 0:30
              </span>
            </button>
          )}

          <video
            ref={videoRef}
            className="h-full w-full object-cover"
            controls={started}
            playsInline
            preload="none"
            poster="/mbd-film-poster-1280.webp"
          >
            {/* 720p is the only source: at this container width it is
                indistinguishable from 1080p and a third of the weight. */}
            <source src="/mbd-film.mp4" type="video/mp4" />
            Your browser cannot play this video.{' '}
            <a href="/mbd-film.mp4" className="underline">
              Download it instead
            </a>
            .
          </video>
        </Reveal>
      </div>
    </section>
  )
}
