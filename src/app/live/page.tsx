import type { Metadata } from 'next'
import Link from 'next/link'
import { stream } from './stream'

export const metadata: Metadata = {
  title: `Live: ${stream.title}`,
  description: stream.dek,
  alternates: { canonical: 'https://financialgurkha.com/live' },
  openGraph: { title: `Live: ${stream.title}`, description: stream.dek, url: 'https://financialgurkha.com/live' },
}

export default function LivePage() {
  const live = stream.status === 'live'
  return (
    <article className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-10">
      <header className="space-y-3 border-b border-current/20 pb-6">
        <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.16em]">
          <span className={`inline-flex items-center gap-1.5 px-2 py-1 text-white ${live ? 'bg-red-600' : 'bg-black'}`}>
            {live ? <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" aria-hidden /> : null}
            {live ? 'Live' : 'Replay'}
          </span>
          <span className="opacity-60">{stream.kicker}</span>
        </p>
        <h1 className="text-3xl font-bold leading-tight sm:text-5xl">{stream.title}</h1>
        <p className="text-sm opacity-70">{stream.when}</p>
        <p className="max-w-3xl text-lg">{stream.dek}</p>
      </header>

      {stream.videoId ? (
        <div className="space-y-2">
          <div className="relative w-full overflow-hidden bg-black" style={{ aspectRatio: '16 / 9' }}>
            <iframe
              className="absolute inset-0 h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${stream.videoId}?autoplay=1&mute=1&rel=0&modestbranding=1&playsinline=1`}
              title={stream.title}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
          <p className="text-xs opacity-60">
            Video: {stream.credit}, via YouTube. Starts muted; tap the player for sound. Stream not loading?{' '}
            <a className="underline" href={`https://www.youtube.com/watch?v=${stream.videoId}`} target="_blank" rel="noopener noreferrer">
              Watch on YouTube
            </a>{' '}
            or on the{' '}
            <a className="underline" href={stream.officialUrl} target="_blank" rel="noopener noreferrer">
              committee’s official webcast
            </a>
            .
          </p>
        </div>
      ) : (
        <p className="border border-current/20 p-4">
          Nothing is streaming right now. The official record is on the{' '}
          <a className="underline" href={stream.officialUrl} target="_blank" rel="noopener noreferrer">
            committee’s hearing page
          </a>
          .
        </p>
      )}

      <section className="space-y-4 border-t border-current/20 pt-6">
        <h2 className="text-xl font-bold">{stream.notes.title}</h2>
        <p className="text-xs opacity-60">{stream.notes.caveat}</p>
        {stream.notes.topics.map((t) => (
          <div key={t.name} className="space-y-2">
            <h3 className="text-lg font-bold">{t.name}</h3>
            <ul className="list-disc space-y-2 pl-5">
              {t.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="space-y-4 border-t border-current/20 pt-6">
        <h2 className="text-xl font-bold">{stream.explainer.title}</h2>
        <p className="max-w-3xl">{stream.explainer.intro}</p>
        <div className="grid gap-4 md:grid-cols-2">
          {stream.explainer.wings.map((w) => (
            <div key={w.name} className="border border-current/20 p-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] opacity-60">{w.role}</p>
              <h3 className="mt-1 text-lg font-bold">{w.name}</h3>
              <ul className="mt-3 space-y-2">
                {w.tools.map((t) => (
                  <li key={t.name}>
                    <span className="font-semibold">{t.name}:</span> {t.note}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="text-xs opacity-60">{stream.explainer.note}</p>
      </section>

      <section className="grid gap-8 md:grid-cols-[3fr_2fr]">
        <div className="space-y-3">
          <h2 className="text-xl font-bold">What to know</h2>
          <ul className="list-disc space-y-2 pl-5">
            {stream.context.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
        <div className="space-y-3">
          <h2 className="text-xl font-bold">Our coverage</h2>
          <ul className="space-y-2">
            {stream.coverage.map((c) => (
              <li key={c.href} className="border-t border-current/20 pt-2">
                <Link className="font-semibold underline underline-offset-4" href={c.href}>
                  {c.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <p className="border-t border-current/20 pt-4 text-xs opacity-60">
        The video is {stream.credit}’s public broadcast of a U.S. Senate hearing, embedded from YouTube; Financial Gurkha does not host or edit it. Quotes in our coverage are checked against the official record before
        publishing. For education and information only. Not financial advice.
      </p>
    </article>
  )
}
