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

  return (
    <section aria-labelledby="film-heading" className="bg-ink px-5 py-14 sm:py-20 text-white sm:px-8 lg:py-32">
      <div className="mx-auto max-w-site">
        <div className="grid gap-6 lg:grid-cols-[42%_1fr] lg:gap-0">
          <h2 id="film-heading" className="text-display-lg font-black lg:pr-12">
            The thirty-second version
          </h2>
          <p className="max-w-[46ch] self-end text-lg leading-relaxed text-white">
            Energy, insurance, waste and broadband, benchmarked in one comparison instead of twelve phone calls.
          </p>
        </div>

        {/* Fixed aspect ratio box: the poster and the video occupy identical
            space, so swapping them causes no layout shift. */}
        <Reveal className="relative mt-12 aspect-video w-full overflow-hidden bg-brand-dark">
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
                sizes="(max-width: 1240px) 100vw, 1200px"
                width={1280}
                height={720}
                alt=""
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <span className="absolute inset-0 bg-brand-deep/25 transition-colors duration-300 group-hover:bg-brand-deep/10" />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-brass text-brand-dark transition-transform duration-300 group-hover:scale-110">
                  <Play size={30} strokeWidth={2.4} className="relative ml-1" aria-hidden="true" />
                </span>
              </span>
              <span className="absolute bottom-0 right-0 bg-ink px-3 py-1.5 text-[13px] font-bold text-white">
                0:30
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
