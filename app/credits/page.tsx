// app/credits/page.tsx
//
// Photo credits. The photographs of Bolton used around the site are openly
// licensed (CC BY / CC BY-SA) and the licences require attribution. The owner
// asked for no credit lines on the pages themselves (6 Nov 2026), so they are
// all listed here and linked from the footer, which satisfies the licences.

import type { Metadata } from 'next'
import { PHOTOS } from '../lib/photos'
import { SITE } from '../lib/site'

export const metadata: Metadata = {
  title: 'Photo credits',
  description: 'Credits and licences for the photographs of Bolton used on this site.',
  alternates: { canonical: `${SITE.url}/credits/` },
  robots: { index: false, follow: true },
}

export default function CreditsPage() {
  const list = Object.values(PHOTOS)
  return (
    <main className="bg-white px-5 pb-24 pt-[120px] sm:px-8 lg:pt-[150px]">
      <div className="mx-auto max-w-site">
        <h1 className="text-display-lg font-black text-ink">Photo credits</h1>
        <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-ink">
          The photographs of Bolton on this site are used under open licences from Wikimedia Commons. They show
          the area we work in. The places and businesses in them are not our clients.
        </p>
        <ul className="mt-12 grid gap-2">
          {list.map(p => (
            <li key={p.key} className="grid gap-4 bg-paper p-5 sm:grid-cols-[160px_1fr] sm:items-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.src800} width={p.w} height={p.h} alt={p.alt} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover sm:w-[160px]" />
              <div className="text-ink">
                <p className="text-lg font-bold">{p.place}</p>
                <p className="mt-1 leading-relaxed">
                  Photo by {p.creator},{' '}
                  <a href={p.licenseUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-brand">{p.license}</a>,{' '}
                  <a href={p.page} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-brand">source on Wikimedia Commons</a>.
                  {' '}Resized and cropped for display.
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </main>
  )
}
