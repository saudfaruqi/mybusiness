// components/ui/PanoramaStrip.tsx
//
// A wide, short photograph of the area run edge to edge between two
// sections (owner, 7 Dec 2026: "more images", "some horizontal"). Only for
// the panoramas in app/lib/photos.ts, which are too thin to crop into a
// PlaceBand. On phones it keeps a usable height and crops the sides; wider
// screens show it at its natural shape, never stretched taller (soft).

import { PHOTOS } from '../../app/lib/photos'

export default function PanoramaStrip({ photo }: { photo: string }) {
  const p = PHOTOS[photo]
  if (!p) return null
  return (
    <figure className="m-0 bg-brand-deep">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={p.src1400}
        srcSet={`${p.src800} ${p.src800.includes('-1400.') ? 1400 : 800}w, ${p.src1400} ${p.w}w`}
        sizes="100vw"
        width={p.w}
        height={p.h}
        alt={p.alt}
        loading="lazy"
        decoding="async"
        className="h-[150px] w-full object-cover sm:h-auto sm:max-h-[340px]"
      />
    </figure>
  )
}
