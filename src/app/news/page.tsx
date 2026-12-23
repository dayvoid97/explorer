import { Fragment } from 'react'
import Link from 'next/link'
import { formatNewsDate, getAllNews, type NewsSummary } from '@/app/lib/news'
import { NewsThumb } from './news-thumb'
import { NewsRailAd } from './news-ads'
import { BRIEFS_PER_AD, NEWS_FEED_AD_SLOT, NEWS_RAIL_AD_SLOT } from './news-ad-config'
import FeedAd from '../components/FeedAd'

export const metadata = {
  title: 'The Daily Brief | Financial Gurkha News',
  description:
    "The day's money news, explained like a friend would. Short, plain-English briefs on markets, rates, and the economy — verified and sourced.",
  alternates: {
    canonical: 'https://financialgurkha.com/news',
  },
  openGraph: {
    title: 'The Daily Brief | Financial Gurkha News',
    description:
      "The day's money news, explained like a friend would. Short, plain-English briefs — verified and sourced.",
    url: 'https://financialgurkha.com/news',
    type: 'website',
    siteName: 'Financial Gurkha',
  },
}

const SERIF = "'Freight Big Pro', Georgia, 'Times New Roman', serif"
const BODY = "Georgia, 'Times New Roman', serif"
const LABEL = 'rgba(0, 0, 0, 0.6)' // kicker text: black, as on the homepage
/*
 * Ads on this page: the layout's banner above the masthead (TopBannerAd, every
 * screen size), a large ad after every fourth brief in the list (FeedAd, every
 * screen size) and, on desktop, one sticky 300×600 in the newspaper ad column
 * (NewsRailAd).
 */

/** First tag, shown as the story's kicker ("META", "OIL"…). */
function kicker(item: NewsSummary) {
  return item.tags?.[0] ?? 'Markets'
}

function Meta({ item }: { item: NewsSummary }) {
  return (
    <p className="text-[11px] uppercase tracking-[0.16em] text-black/55">
      <span className="font-bold" style={{ color: LABEL }}>
        {kicker(item)}
      </span>
      <span className="mx-2 text-black/25">·</span>
      {formatNewsDate(item.date)}
      <span className="mx-2 text-black/25">·</span>
      {item.readMinutes} min read
    </p>
  )
}

/** The newest brief, set large at the top of the page. */
function LeadStory({ item }: { item: NewsSummary }) {
  return (
    <Link
      href={`/news/${item.slug}`}
      className="group grid items-start gap-6 md:grid-cols-[1.35fr_1fr] md:gap-8"
    >
      <div className="relative aspect-video overflow-hidden rounded-sm bg-black/5">
        <NewsThumb
          src={item.image}
          alt={item.headline}
          sizes="(min-width: 768px) 560px, 100vw"
          priority
        />
      </div>
      <div className="flex flex-col justify-center">
        <p
          className="mb-3 text-[11px] font-bold uppercase tracking-[0.25em]"
          style={{ color: LABEL }}
        >
          Latest brief
        </p>
        <h2
          className="text-3xl font-bold leading-[1.1] text-black group-hover:underline group-hover:decoration-[#C8A048] group-hover:decoration-2 group-hover:underline-offset-4 md:text-[1.75rem] lg:text-[2rem]"
          style={{ fontFamily: SERIF, letterSpacing: '-0.015em' }}
        >
          {item.headline}
        </h2>
        <p
          className="mt-4 line-clamp-4 text-[17px] md:line-clamp-3 md:text-base leading-relaxed text-black/65"
          style={{ fontFamily: BODY }}
        >
          {item.dek}
        </p>
        <div className="mt-5">
          <Meta item={item} />
        </div>
      </div>
    </Link>
  )
}

/** One row in the day-by-day list: text on the left, thumbnail on the right. */
function BriefRow({ item }: { item: NewsSummary }) {
  return (
    <Link href={`/news/${item.slug}`} className="group flex gap-4 py-5 sm:gap-6">
      <div className="min-w-0 flex-1">
        <h3
          className="text-[19px] font-bold leading-snug text-black group-hover:underline group-hover:decoration-[#C8A048] group-hover:decoration-2 group-hover:underline-offset-4 sm:text-[22px]"
          style={{ fontFamily: SERIF }}
        >
          {item.headline}
        </h3>
        <p
          className="mt-2 line-clamp-2 text-[15px] leading-relaxed text-black/65 sm:text-base"
          style={{ fontFamily: BODY }}
        >
          {item.dek}
        </p>
        <div className="mt-3">
          <Meta item={item} />
        </div>
      </div>
      <div className="relative mt-1 aspect-[4/3] w-24 shrink-0 self-start overflow-hidden rounded-sm bg-black/5 sm:aspect-video sm:w-44">
        <NewsThumb src={item.image} alt="" sizes="(min-width: 640px) 176px, 96px" />
      </div>
    </Link>
  )
}

/** Briefs after the lead, grouped under a heading for each publication day. */
function groupByDay(items: NewsSummary[]) {
  const groups: { label: string; items: NewsSummary[] }[] = []
  for (const item of items) {
    const label = formatNewsDate(item.date, 'long')
    const last = groups[groups.length - 1]
    if (last && last.label === label) last.items.push(item)
    else groups.push({ label, items: [item] })
  }
  return groups
}

export default async function NewsIndexPage() {
  const items = await getAllNews() // newest first
  // Lead = the day's Daily Brief (newest pre-market / daily-brief item, same
  // rule as the homepage left column); fallback to the newest item overall.
  const lead =
    items.find(
      (n) =>
        /pre-market|daily-brief/.test(n.slug) ||
        /pre-market|daily brief/i.test(n.headline) ||
        n.tags?.some((t) => /pre-market|daily brief/i.test(t))
    ) ?? items[0]
  const rest = items.filter((n) => n.slug !== lead?.slug)
  const days = groupByDay(rest)
  // Slug → ad number for every fourth brief, counted down the whole list rather
  // than per day, and never after the last one
  const adAfter = new Map(
    rest.flatMap((n, i) =>
      (i + 1) % BRIEFS_PER_AD === 0 && i < rest.length - 1
        ? [[n.slug, (i + 1) / BRIEFS_PER_AD] as const]
        : []
    )
  )
  const edition = lead ? formatNewsDate(lead.date, 'long') : ''

  return (
    <main className="px-3 py-6 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-5xl rounded-sm border border-black/15 bg-white px-5 pb-12 pt-6 shadow-[0_2px_24px_rgba(0,0,0,0.06)] sm:px-10">
        {/* ---------- Nameplate ---------- */}
        <header className="text-center">
          <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-black/55 sm:text-[11px]">
            <span>Financial Gurkha</span>
            <span className="hidden sm:inline">Wall Street · New York</span>
            <span>{items.length} briefs</span>
          </div>
          <div className="mt-3 border-t-[3px] border-double border-black" />
          {/* No visible title; kept for screen readers and search engines */}
          <h1 className="sr-only">The Daily Brief</h1>
          <div className="flex flex-col items-center justify-between gap-1 py-2 text-[11px] uppercase tracking-[0.18em] text-black/65 sm:flex-row">
            <span>{edition}</span>
            <span
              className="normal-case tracking-normal italic text-black/55"
              style={{ fontFamily: BODY }}
            >
              The day&apos;s money news, explained like a friend would.
            </span>
          </div>
          <div className="border-t border-black" />
        </header>

        {!lead ? (
          <p className="py-16 text-center text-lg text-black/55" style={{ fontFamily: BODY }}>
            The news desk is brewing its first brief. Check back soon.
          </p>
        ) : (
          <>
            <section className="pt-8" aria-label="Latest brief">
              <LeadStory item={lead} />
            </section>

            {/* Desktop: the day-by-day list beside a newspaper ad column (once its unit is set). */}
            <div
              className={
                NEWS_RAIL_AD_SLOT ? 'lg:grid lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-10' : ''
              }
            >
              <div className="min-w-0">
                {days.map((day) => (
                  <section key={day.label} className="mt-10" aria-label={day.label}>
                    <h2 className="flex items-center gap-4 text-[11px] font-bold uppercase tracking-[0.25em] text-black">
                      {day.label === edition ? `More from ${day.label}` : day.label}
                      <span className="h-px flex-1 bg-black/25" />
                    </h2>
                    <div className="divide-y divide-black/15">
                      {day.items.map((item) => (
                        <Fragment key={item.slug}>
                          <BriefRow item={item} />
                          {adAfter.has(item.slug) ? (
                            <FeedAd
                              slot={NEWS_FEED_AD_SLOT}
                              position={`news_feed_${adAfter.get(item.slug)}`}
                              className="-mx-8 sm:mx-0"
                            />
                          ) : null}
                        </Fragment>
                      ))}
                    </div>
                  </section>
                ))}
              </div>
              {/* Desktop only; renders nothing on phones and tablets. */}
              <NewsRailAd />
            </div>

            <footer
              className="mt-12 border-t border-black/25 pt-5 text-center text-sm text-black/55"
              style={{ fontFamily: BODY }}
            >
              <p className="italic">
                Plain-English explainers, not advice. Every brief lists its sources.
              </p>
              <p className="mt-2">
                <a
                  href="/rss.xml"
                  className="font-semibold text-black/80 underline decoration-[#C8A048] decoration-2 underline-offset-4 hover:text-black"
                >
                  Follow by RSS
                </a>
              </p>
            </footer>
          </>
        )}
      </div>
    </main>
  )
}
