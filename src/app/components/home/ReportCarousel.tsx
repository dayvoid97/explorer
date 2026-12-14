'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { playfair } from '@/app/fonts'

export type ReportSlide = {
  id: string
  kicker: string
  title: string
  dek: string
  href: string
  headlines: { label: string; href: string }[]
}

/**
 * Homepage carousel of the special-report sections (Nvidia, US vs China AI,
 * Anthropic Reporting). Black band between the markets panel and Research,
 * same styling as the original single Nvidia block. Auto-advances every 6s,
 * pauses on hover/focus, and never auto-advances under prefers-reduced-motion.
 */
export default function ReportCarousel({ slides }: { slides: ReportSlide[] }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [adShown, setAdShown] = useState(false)
  const [adUnfilled, setAdUnfilled] = useState(false)
  const touchX = useRef<number | null>(null)
  const adRef = useRef<HTMLModElement>(null)
  const adPushed = useRef(false)
  // The ad runs as the final slide, after the three reports.
  const total = slides.length + 1
  const adIndex = slides.length

  const go = useCallback(
    (next: number) => setIndex(((next % total) + total) % total),
    [total],
  )

  useEffect(() => {
    if (paused || total < 2) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // Reports get 6s; the ad slide gets about 8s.
    const timer = setTimeout(() => setIndex((i) => (i + 1) % total), index === adIndex ? 8000 : 6000)
    return () => clearTimeout(timer)
  }, [paused, total, index, adIndex])

  // Render the ad unit only once its slide is first shown, push exactly once
  // (adsbygoogle.js itself is loaded site-wide in the root layout).
  useEffect(() => {
    if (index === adIndex) setAdShown(true)
  }, [index, adIndex])

  useEffect(() => {
    if (!adShown || adPushed.current) return
    adPushed.current = true
    try {
      const w = window as unknown as { adsbygoogle?: unknown[] }
      ;(w.adsbygoogle = w.adsbygoogle || []).push({})
    } catch {
      setAdUnfilled(true)
    }
    // If AdSense returns no ad, swap in the house fallback.
    const check = setInterval(() => {
      const status = adRef.current?.getAttribute('data-ad-status')
      if (status === 'unfilled') {
        setAdUnfilled(true)
        clearInterval(check)
      } else if (status === 'filled') {
        clearInterval(check)
      }
    }, 500)
    const stop = setTimeout(() => clearInterval(check), 15000)
    return () => {
      clearInterval(check)
      clearTimeout(stop)
    }
  }, [adShown])

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Special reports"
      className="mt-14 bg-black text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') go(index - 1)
        if (e.key === 'ArrowRight') go(index + 1)
      }}
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX
        setPaused(true)
      }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return
        const dx = e.changedTouches[0].clientX - touchX.current
        if (Math.abs(dx) > 48) go(index + (dx < 0 ? 1 : -1))
        touchX.current = null
        setPaused(false)
      }}
    >
      <div className="grid overflow-hidden">
        {slides.map((slide, i) => {
          const active = i === index
          return (
            <div
              key={slide.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${total}: ${slide.title}`}
              aria-hidden={!active}
              className={`col-start-1 row-start-1 grid gap-8 px-5 py-9 transition-all duration-700 ease-out motion-reduce:transition-none sm:px-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-14 lg:py-12 ${
                active
                  ? 'visible translate-x-0 opacity-100'
                  : 'invisible pointer-events-none translate-x-6 opacity-0'
              }`}
            >
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/55">{slide.kicker}</p>
                <h2
                  className={`${playfair.className} mt-3 text-[34px] font-semibold leading-[1.05] sm:text-[46px]`}
                >
                  {slide.title}
                </h2>
                <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-white/75">{slide.dek}</p>
                <Link
                  href={slide.href}
                  tabIndex={active ? 0 : -1}
                  className="mt-6 inline-block border border-white px-5 py-3 text-[11px] font-bold uppercase tracking-[0.2em] transition hover:bg-white hover:text-black"
                >
                  Explore the full report →
                </Link>
              </div>
              <div className="self-end">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/55">In this report</p>
                <ul className="mt-3 divide-y divide-white/15 border-t border-white/15">
                  {slide.headlines.map((h) => (
                    <li key={h.href + h.label}>
                      <Link
                        href={h.href}
                        tabIndex={active ? 0 : -1}
                        className="block py-3 text-[16px] font-semibold leading-snug hover:underline"
                      >
                        {h.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )
        })}
        <div
          role="group"
          aria-roledescription="slide"
          aria-label={`${total} of ${total}: Advertisement`}
          aria-hidden={index !== adIndex}
          className={`col-start-1 row-start-1 flex flex-col items-center justify-center px-5 py-9 transition-all duration-700 ease-out motion-reduce:transition-none sm:px-8 lg:py-12 ${
            index === adIndex
              ? 'visible translate-x-0 opacity-100'
              : 'invisible pointer-events-none translate-x-6 opacity-0'
          }`}
        >
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/45">Advertisement</p>
          {adUnfilled ? (
            <div className="mt-4 text-center">
              <p className={`${playfair.className} text-[30px] font-semibold leading-tight sm:text-[38px]`}>
                Only Ws in the chat.
              </p>
              <p className="mx-auto mt-3 max-w-md text-[16px] leading-relaxed text-white/70">
                Every report, brief and scoreboard in one place — start at our links page.
              </p>
              <Link
                href="/links"
                tabIndex={index === adIndex ? 0 : -1}
                className="mt-6 inline-block border border-white px-5 py-3 text-[11px] font-bold uppercase tracking-[0.2em] transition hover:bg-white hover:text-black"
              >
                financialgurkha.com/links →
              </Link>
            </div>
          ) : (
            <div className="mt-3 w-full max-w-[970px]">
              {/* fg-report-carousel-pullpage */}
              {adShown ? (
                <ins
                  ref={adRef}
                  className="adsbygoogle"
                  style={{ display: 'block' }}
                  data-ad-client="ca-pub-8441965953327461"
                  data-ad-slot="6335695559"
                  data-ad-format="auto"
                  data-full-width-responsive="true"
                />
              ) : null}
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-white/15 px-5 py-4 sm:px-8">
        <div className="flex items-center gap-2" role="tablist" aria-label="Choose report">
          {slides.map((slide, i) => (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={slide.title}
              onClick={() => go(i)}
              className={`h-2 rounded-full transition-all duration-500 motion-reduce:transition-none ${
                i === index ? 'w-8 bg-white' : 'w-2 bg-white/35 hover:bg-white/60'
              }`}
            />
          ))}
          <button
            type="button"
            role="tab"
            aria-selected={index === adIndex}
            aria-label="Advertisement"
            onClick={() => go(adIndex)}
            className={`h-2 rounded-full transition-all duration-500 motion-reduce:transition-none ${
              index === adIndex ? 'w-8 bg-white' : 'w-2 bg-white/35 hover:bg-white/60'
            }`}
          />
          <span className="ml-3 hidden text-[11px] font-bold uppercase tracking-[0.14em] text-white/55 sm:inline">
            {index === adIndex ? 'Advertisement' : slides[index].title}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Previous report"
            onClick={() => go(index - 1)}
            className="border border-white/30 px-4 py-2 text-[13px] transition hover:border-white hover:bg-white hover:text-black"
          >
            ←
          </button>
          <button
            type="button"
            aria-label="Next report"
            onClick={() => go(index + 1)}
            className="border border-white/30 px-4 py-2 text-[13px] transition hover:border-white hover:bg-white hover:text-black"
          >
            →
          </button>
        </div>
      </div>
    </section>
  )
}
