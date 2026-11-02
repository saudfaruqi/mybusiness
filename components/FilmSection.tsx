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

  return (
    <section
      aria-labelledby="film-heading"
      className="py-16 sm:py-24 px-4 sm:px-6 bg-[#F5F5F2]"
    >
      <div className="max-w-5xl mx-auto">
        <p className="text-[11px] font-black uppercase tracking-[0.25em] text-[#0057C2] mb-3">
          30 seconds
        </p>
        <h2
          id="film-heading"
          className="text-3xl sm:text-4xl font-black tracking-tight text-[#1A1A2E] mb-3"
        >
          What we actually do
        </h2>
        <p className="text-sm text-[#4A4A5E] max-w-xl leading-relaxed mb-8">
          Energy, insurance, waste and broadband — benchmarked against the
          market, in one comparison instead of twelve phone calls.
        </p>

        {/* Fixed aspect ratio box: the poster and the video occupy identical
            space, so swapping them causes no layout shift. */}
        <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-[#003E8A] shadow-[0_24px_60px_-18px_rgba(0,62,138,0.45)]">
          {!started && (
            <button
              type="button"
              onClick={start}
              aria-label="Play the mybusinessdeals film, 30 seconds"
              className="group absolute inset-0 z-10 w-full h-full cursor-pointer"
            >
              {/* Plain <img>: the static export disables next/image resizing,
                  so the responsive WebP sizes are supplied by hand. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/mbd-film-poster-1280.webp"
                srcSet="/mbd-film-poster-800.webp 800w, /mbd-film-poster-1280.webp 1280w"
                sizes="(max-width: 1024px) 100vw, 1024px"
                width={1280}
                height={720}
                alt=""
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <span className="absolute inset-0 bg-[#00214d]/25 transition-colors duration-300 group-hover:bg-[#00214d]/10" />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="flex items-center justify-center w-20 h-20 rounded-full bg-[#FFB547] text-[#003E8A] shadow-lg transition-transform duration-300 group-hover:scale-110">
                  <Play size={30} strokeWidth={2.4} className="ml-1" aria-hidden="true" />
                </span>
              </span>
              <span className="absolute bottom-5 right-6 text-[11px] font-bold tracking-widest text-white/80 uppercase">
                0:30
              </span>
            </button>
          )}

          <video
            ref={videoRef}
            className="w-full h-full object-cover"
            controls={started}
            playsInline
            preload="none"
            poster="/mbd-film-poster-1280.webp"
          >
            {/* 720p is the only source: at this container width it is
                indistinguishable from 1080p and a third of the weight.
                Swap to mbd-film-1080.mp4 if this ever goes full-bleed. */}
            <source src="/mbd-film.mp4" type="video/mp4" />
            Your browser cannot play this video.{' '}
            <a href="/mbd-film.mp4" className="underline">
              Download it instead
            </a>
            .
          </video>
        </div>
      </div>
    </section>
  )
}