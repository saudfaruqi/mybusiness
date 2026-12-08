'use client'

// components/home/HeroVideo.tsx
//
// The 12-second brand loop (design/hero-video). Silent, looped and inline, so
// browsers allow autoplay. Phones get the 720p file. Anyone who has asked for
// reduced motion sees the poster still instead of the video.

import { useEffect, useState } from 'react'

export default function HeroVideo({ className = '' }: { className?: string }) {
  const [still, setStill] = useState(false)
  const [small, setSmall] = useState(false)
  useEffect(() => {
    setStill(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    setSmall(window.matchMedia('(max-width: 767px)').matches)
  }, [])

  const alt = 'mybusinessdeals: we read your bill, compare 30+ suppliers and sort your renewal'
  if (still) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src="/video/mbd-hero-poster.webp" alt={alt} width={1920} height={1080} className={className} />
  }
  return (
    <video
      key={small ? 'sm' : 'lg'}
      className={className}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      poster="/video/mbd-hero-poster.webp"
      aria-label={alt}
    >
      {!small && <source src="/video/mbd-hero-1080.webm" type="video/webm" />}
      <source src={small ? '/video/mbd-hero-720.mp4' : '/video/mbd-hero-1080.mp4'} type="video/mp4" />
    </video>
  )
}
