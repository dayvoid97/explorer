import Link from 'next/link'
import Image from 'next/image'
import { inter, playfair } from './fonts'
import { getAllPosts } from './lib/markdown'
import { formatNewsDate, getAllNews, newsTimestamp, type NewsSummary } from './lib/news'
import { getMarkets } from './lib/markets'
import { BRAND, BRAND_TITLE } from './lib/brand'
import { resolveCoverImage } from './lib/cover-image'
import MarketStrip from './components/home/MarketStrip'
import MarketsPanel from './components/home/MarketsPanel'
import StreetGallery from './components/home/StreetGallery'
import ReportCarousel, { type ReportSlide } from './components/home/ReportCarousel'
import DisplayAd from './components/DisplayAd'
import { SECTION as FLEET } from './nvidia-report/content'
import { SECTION as CUBA } from './cuba-report/content'
import { getStreetPhotos } from './lib/street-photos'

// Newspaper-style serif for the hero headlines; the brand serif used in video plates and cards
const serif = playfair

export const metadata = {
  // Absolute title (no brand suffix) — the root layout template is bypassed
  // deliberately here so the homepage title reads cleanly in search results.
  title: {
    absolute: BRAND_TITLE,
  },
  description: BRAND.bio,
  alternates: { canonical: 'https://financialgurkha.com' },
}

// Market data and the newest briefs refresh every 10 minutes
export const revalidate = 600

/**
 * The homepage, in black and white: the market strip, then a three-column hero
 * in the financial-newspaper layout (newest brief, newest research article,
 * latest briefs), more briefs, the markets panel, research, then the Wall
 * Street postcards.
 */
// Articles in A Deeper Look Into Nvidia (see app/nvidia-report/content.ts)
const fleetSlugs: string[] = [...FLEET.articles]

const kicker = (item: NewsSummary) => item.tags?.[0] ?? 'Markets'

// Covers are full-size originals; the optimizer serves a resized copy that fits the slot.
function Cover({
  image,
  sizes,
  priority = false,
}: {
  image?: string
  sizes: string
  priority?: boolean
}) {
  const img = resolveCoverImage(image)
  if (!img) return null
  return (
    <Image
      src={img.src}
      alt=""
      fill
      sizes={sizes}
      quality={75}
      priority={priority}
      unoptimized={!img.optimize}
      className="object-cover"
    />
  )
}

function Kicker({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-black/60">{children}</p>
  )
}

function SectionHead({ title, href, cta }: { title: string; href: string; cta: string }) {
  return (
    <div className="flex items-baseline justify-between border-t-2 border-black pt-4">
      <h2 className="text-[13px] font-black uppercase tracking-[0.16em]">{title}</h2>
      <Link href={href} className="text-[12px] font-semibold hover:underline">
        {cta} →
      </Link>
    </div>
  )
}

export default async function Home() {
  const [news, posts, markets] = await Promise.all([getAllNews(), getAllPosts(), getMarkets()])
  const streetPhotos = getStreetPhotos()
  // Hero: the three newest research articles (newest in the middle), the three latest briefs on the right
  const newestFirst = [...posts]
    .filter((p) => p.slug)
    .sort((a, b) => newsTimestamp(b.date) - newsTimestamp(a.date))
  const [featured, second, third] = newestFirst
  // Left hero = the Daily Brief section: newest pre-market / daily-brief item
  const brief = news.find((n) =>
    /pre-market|daily-brief/.test(n.slug) ||
    /pre-market|daily brief/i.test(n.headline) ||
    n.tags?.some((t) => /pre-market|daily brief/i.test(t))
  )
  // The Research section below continues after the hero. Special-report articles have their
  // own band, so the grid skips them
  const research = newestFirst.slice(brief ? 1 : 3).filter((p) => p.slug !== third?.slug).filter((p) => !fleetSlugs.includes(p.slug!)).slice(0, 5)

  const titleOf = (slug: string) => posts.find((p) => p.slug === slug)?.title ?? slug
  const reportSlides: ReportSlide[] = [
    {
      id: 'cuba-report',
      kicker: 'Special report',
      title: CUBA.title,
      dek: 'The US strike on Havana, the sanctions that reach foreign companies, an economy down 11.5%, and the listed companies with money at stake. Our running guide for investors, built from primary sources.',
      href: CUBA.path,
      headlines: [
        ...CUBA.articles.slice(0, 4).map((slug) => ({ label: titleOf(slug), href: `/blog/${slug}` })),
        { label: 'Timeline: from the January order to the strike', href: `${CUBA.path}#timeline` },
      ],
    },
    {
      id: 'nvidia-report',
      kicker: 'Special report',
      title: 'A Deeper Look Into Nvidia',
      dek: 'Eight lawsuits in thirty days, a delayed 10-Q with failed controls, and the chip-tracking software NVIDIA will require of non-US neoclouds. Our running deep-dive on NVIDIA, built from the primary filings.',
      href: '/nvidia-report',
      headlines: [
        ...posts
          .filter((p) => p.slug && fleetSlugs.includes(p.slug))
          .sort((a, b) => fleetSlugs.indexOf(a.slug!) - fleetSlugs.indexOf(b.slug!))
          .map((p) => ({ label: p.title, href: `/blog/${p.slug}` })),
        { label: 'Timeline: the docket, the filings, the software', href: '/nvidia-report#timeline' },
      ],
    },
    {
      id: 'us-china-ai',
      kicker: 'Special report',
      title: 'US vs China AI: The Race Map',
      dek: 'Our running neck-to-neck comparison of American and Chinese AI companies: who raises the equity, who has the users, who books the revenue, who builds the concrete. China wins users and tokens; America wins the money, 23 to 1.',
      href: '/us-china-ai',
      headlines: [
        { label: titleOf('us-china-ai-companies-neck-to-neck'), href: '/blog/us-china-ai-companies-neck-to-neck' },
        { label: 'The scoreboard: equity, users, revenue, capex', href: '/us-china-ai#scoreboard' },
        { label: titleOf('who-controls-anthropic-share-classes-long-term-benefit-trust'), href: '/blog/who-controls-anthropic-share-classes-long-term-benefit-trust' },
        { label: titleOf('anthropic-compute-deals-google-amazon-broadcom-nvidia-amd-microsoft'), href: '/blog/anthropic-compute-deals-google-amazon-broadcom-nvidia-amd-microsoft' },
        { label: 'What to watch: DeepSeek, Moonshot, token pricing', href: '/us-china-ai#watch' },
      ],
    },
    {
      id: 'anthropic-report',
      kicker: 'Special report',
      title: 'Anthropic Reporting',
      dek: 'Our running coverage of Anthropic: the record IPO, the 23-date lockup calendar freeing about 15.5 billion shares, who owns ANT and who controls it, the revenue, the compute deals and the valuation.',
      href: '/anthropic-report',
      headlines: [
        'anthropic-s1-ipo-filing-complete-analysis',
        'who-controls-anthropic-share-classes-long-term-benefit-trust',
        'anthropic-lockup-calendar-who-owns-ant',
        'anthropic-revenue-growth-2023-2026-quarterly-annual',
        'anthropic-compute-deals-google-amazon-broadcom-nvidia-amd-microsoft',
      ].map((slug) => ({ label: titleOf(slug), href: `/blog/${slug}` })),
    },
    {
      id: 'jacky-liang-case',
      kicker: 'Special report · New York',
      title: 'The Jacky Liang Case',
      dek: 'Follow the court proceedings following the death of Jacky Liang in Brooklyn. A developing record of the separate cases, reported upcoming hearings, public statements and the wider New York context.',
      href: '/the-jacky-liang-case',
      headlines: [
        { label: 'What comes next: upcoming court proceedings', href: '/the-jacky-liang-case#next' },
        { label: 'Court tracker: the three separate cases', href: '/the-jacky-liang-case#courts' },
        { label: 'Chronology of the case', href: '/the-jacky-liang-case#timeline' },
        { label: 'Public statements and legal positions', href: '/the-jacky-liang-case#voices' },
        { label: 'The New York backdrop', href: '/the-jacky-liang-case#backdrop' },
      ],
    },
  ]

  const restNews = brief ? news.filter((n) => n.slug !== brief.slug) : news
  const latest = restNews.slice(0, 3)
  const more = restNews.slice(3, 7)
  const today = new Date().toLocaleDateString('en-US', {
    timeZone: 'America/New_York',
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })

  return (
    <div className={`${inter.className} bg-white text-black`}>
      <MarketStrip initial={markets} />

      <div className="mx-auto max-w-[1400px] px-4 pb-20 sm:px-6">
        <div className="flex items-center justify-between py-4 text-[12px]">
          <p className="font-semibold">{today}</p>
          <Link href="/news" className="font-semibold hover:underline">
            The Daily Brief →
          </Link>
        </div>

        {/* ============ HERO: three newest research · latest briefs ============ */}
        {featured || latest.length ? (
          <section
            aria-label="Top stories"
            className="grid gap-10 border-t-2 border-black pt-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,2.2fr)_minmax(0,1fr)] lg:gap-0"
          >
            {/* Left: the Daily Brief (newest pre-market/brief), third blog pinned below */}
            <div className="order-2 flex flex-col lg:order-none lg:pr-8">
              {brief ? (
                <Link href={`/news/${brief.slug}`} className="group block">
                  <p className="text-[15px] font-semibold">The Daily Brief</p>
                  <h2
                    className={`${serif.className} mt-3 text-[34px] font-semibold leading-[1.08] tracking-[-0.01em] group-hover:underline sm:text-[42px]`}
                  >
                    {brief.headline}
                  </h2>
                  <p className="mt-4 line-clamp-4 text-[17px] leading-relaxed text-black/65">{brief.dek}</p>
                  <p className="mt-3 text-[12px] text-black/50">{formatNewsDate(brief.date)}</p>
                </Link>
              ) : second ? (
                <Link href={`/blog/${second.slug}`} className="group block">
                  <p className="text-[15px] font-semibold">{second.categories?.[0] ?? 'Research'}</p>
                  <h2
                    className={`${serif.className} mt-3 text-[34px] font-semibold leading-[1.08] tracking-[-0.01em] group-hover:underline sm:text-[42px]`}
                  >
                    {second.title}
                  </h2>
                  <p className="mt-4 line-clamp-4 text-[17px] leading-relaxed text-black/65">{second.subtitle}</p>
                  <p className="mt-3 text-[12px] text-black/50">
                    {second.author ? `By ${second.author} · ` : ''}
                    {formatNewsDate(second.date)}
                  </p>
                </Link>
              ) : null}
              {third ? (
                <Link
                  href={`/blog/${third.slug}`}
                  className="group mt-8 block border-l border-black/30 pl-5 lg:mt-auto lg:pt-10"
                >
                  <h3
                    className={`${serif.className} text-[20px] font-semibold leading-snug group-hover:underline`}
                  >
                    {third.title}
                  </h3>
                  <span className="mt-3 inline-block border border-black px-2 py-1 text-[11px] font-semibold uppercase tracking-[0.12em]">
                    {third.categories?.[0] ?? 'Research'}
                  </span>
                </Link>
              ) : null}
            </div>

            {/* Center: the newest research article, image over a shaded caption panel */}
            {featured ? (
              <Link
                href={`/blog/${featured.slug}`}
                className="group order-1 flex flex-col lg:order-none lg:border-l lg:border-black/15 lg:px-8"
              >
                {featured.image ? (
                  <div className="relative aspect-[16/9] overflow-hidden bg-black/5">
                    <Cover image={featured.image} sizes="(min-width: 1024px) 660px, 100vw" priority />
                  </div>
                ) : null}
                <div className="flex-1 bg-black/[0.05] px-6 py-6 text-center sm:px-10">
                  <p className="text-[15px] font-semibold">{featured.categories?.[0] ?? 'Research'}</p>
                  <h1
                    className={`${serif.className} mt-3 text-[26px] leading-tight group-hover:underline sm:text-[32px]`}
                  >
                    <span className="font-bold">Research.</span>{' '}
                    <span className="font-medium">{featured.title}</span>
                  </h1>
                  <p className="mt-3 text-[13px] text-black/55">
                    {featured.author ? `By ${featured.author} · ` : ''}
                    {formatNewsDate(featured.date)}
                  </p>
                </div>
              </Link>
            ) : null}

            {/* Right: the three latest briefs, the first with a picture */}
            {latest.length ? (
              <div className="order-3 lg:order-none lg:border-l lg:border-black/15 lg:pl-8">
                <h2 className="text-[15px] font-semibold">
                  <Link href="/news" className="hover:underline">
                    Latest
                  </Link>
                </h2>
                <ol className="mt-3">
                  {latest.map((item, i) => (
                    <li key={item.slug} className={i ? 'border-t border-black/15 py-4' : 'pb-4'}>
                      <Link href={`/news/${item.slug}`} className="group block">
                        {i === 0 && item.image ? (
                          <div className="relative mb-3 aspect-[16/10] overflow-hidden bg-black/5">
                            <Cover image={item.image} sizes="(min-width: 1024px) 300px, 100vw" />
                          </div>
                        ) : null}
                        <h3
                          className={`${serif.className} font-semibold leading-snug group-hover:underline ${
                            i === 0 ? 'text-[20px]' : 'text-[17px]'
                          }`}
                        >
                          {item.headline}
                        </h3>
                        <p className="mt-1.5 text-[12px] text-black/50">{formatNewsDate(item.date)}</p>
                      </Link>
                    </li>
                  ))}
                </ol>
              </div>
            ) : null}
          </section>
        ) : null}

        {/* ============ AD: AdSense unit "fg-homepage-dec", below the hero ============ */}
        <div className="mt-10">
          <DisplayAd position="home_hero_below" slot="6022461670" />
        </div>

        {more.length ? (
          <section
            aria-label="More briefs"
            className="mt-10 grid gap-8 border-t border-black/15 pt-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {more.map((item) => (
              <Link key={item.slug} href={`/news/${item.slug}`} className="group">
                {item.image ? (
                  <div className="relative aspect-[16/9] overflow-hidden bg-black/5">
                    <Cover
                      image={item.image}
                      sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"
                    />
                  </div>
                ) : null}
                <div className="mt-3">
                  <Kicker>{kicker(item)}</Kicker>
                  <h3 className="mt-1 text-[17px] font-bold leading-snug group-hover:underline">
                    {item.headline}
                  </h3>
                </div>
              </Link>
            ))}
          </section>
        ) : null}

        {/* ============ MARKETS ============ */}
        <div className="mt-14">
          <MarketsPanel data={markets} />
        </div>

        {/* ============ SPECIAL REPORTS: Nvidia · US vs China AI · Anthropic · Jacky Liang ============ */}
        <ReportCarousel slides={reportSlides} />

        {/* ============ RESEARCH ============ */}
        {research.length ? (
          <section aria-label="Research" className="mt-14">
            <SectionHead title="Research" href="/blog" cta="All research" />
            <div className="mt-6 grid gap-8 lg:grid-cols-12">
              <Link href={`/blog/${research[0].slug}`} className="group lg:col-span-6">
                {research[0].image ? (
                  <div className="relative aspect-[16/9] overflow-hidden bg-black/5">
                    <Cover image={research[0].image} sizes="(min-width: 1024px) 600px, 100vw" />
                  </div>
                ) : null}
                <h3 className="mt-4 text-[26px] font-black leading-tight tracking-[-0.015em] group-hover:underline">
                  {research[0].title}
                </h3>
                <p className="mt-2 line-clamp-3 text-[15px] leading-relaxed text-black/70">
                  {research[0].subtitle}
                </p>
                <p className="mt-2 text-[12px] text-black/50">
                  {formatNewsDate(research[0].date)} · {research[0].author}
                </p>
              </Link>
              <div className="grid gap-x-8 sm:grid-cols-2 lg:col-span-6">
                {research.slice(1).map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="group border-b border-black/15 py-4 first:pt-0 sm:[&:nth-child(2)]:pt-0"
                  >
                    <Kicker>{post.categories?.[0] ?? 'Research'}</Kicker>
                    <h3 className="mt-1 text-[18px] font-bold leading-snug group-hover:underline">
                      {post.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-[14px] text-black/65">{post.subtitle}</p>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        ) : null}
      </div>

      {/* ============ FROM THE STREET: the Wall Street postcard ============ */}
      {streetPhotos.length ? (
        <section aria-labelledby="from-the-street" className="bg-black text-white">
          <div className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 sm:py-20">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-white/50">
              From the Street
            </p>
            <div className="mt-5 flex flex-wrap items-end justify-between gap-6">
              <h2
                id="from-the-street"
                className={`${serif.className} max-w-xl text-[32px] font-semibold leading-tight sm:text-[40px]`}
              >
                We walk the blocks we write about.
              </h2>
              <p className="max-w-sm text-[15px] leading-relaxed text-white/60">
                Financial Gurkha operates from New York City. Most articles are researched and written
                from Wall Street and the surrounding Financial District — on the ground, at least twice
                a week.
              </p>
            </div>
            <div className="mt-10">
              <StreetGallery photos={streetPhotos} />
            </div>
            <div className="mt-8 flex justify-end">
              <Link
                href="/wall-street"
                className="border border-white/20 px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/70 transition hover:border-white hover:text-white"
              >
                See the full wall of postcards →
              </Link>
            </div>
          </div>
        </section>
      ) : null}
    </div>
  )
}
