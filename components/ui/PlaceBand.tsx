// components/ui/PlaceBand.tsx
//
// One large, real photograph of the area we work in, full width, with its
// place name and licence credit underneath. Use it once per page, usually
// straight after the hero, so inner pages carry a real picture instead of
// icons. Photos come from app/lib/photos.ts; they show the area, never a
// client, our office or our team. No caption on the page (owner's choice,
// 6 Nov 2026): the licence credits live on /credits/, linked from the footer.

import { PHOTOS } from '../../app/lib/photos'

export default function PlaceBand({ photo }: { photo: keyof typeof PHOTOS | string; caption?: string }) {
  const p = PHOTOS[photo as string]
  if (!p) return null
  return (
    <figure className="m-0 bg-white">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={p.src1400}
        srcSet={`${p.src800} 800w, ${p.src1400} 1400w`}
        sizes="100vw"
        width={p.w}
        height={p.h}
        alt={p.alt}
        loading="lazy"
        decoding="async"
        className="h-[34svh] min-h-[220px] w-full object-cover lg:h-[48svh]"
      />
    </figure>
  )
}
