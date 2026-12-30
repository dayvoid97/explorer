import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { inter, playfair } from '@/app/fonts'
import { getAllPosts } from '@/app/lib/markdown'
import { formatNewsDate } from '@/app/lib/news'
import { resolveCoverImage } from '@/app/lib/cover-image'
import DisplayAd from '@/app/components/DisplayAd'
import ReportAnalytics from './ReportAnalytics'
import {
  SECTION,
  shortAnswer,
  newsUpdate,
  numbers,
  exposure,
  facts,
  newsLinks,
  timeline,
  watch,
  faq,
  primarySources,
  AD_SLOTS,
} from './content'


const TITLE = 'The Cuba Primer: US Strike, Sanctions, Economy and Companies Exposed'
const DESCRIPTION =
  "Financial Gurkha's running guide to the US and Cuba for investors: the December 2026 strike on Havana, secondary sanctions, an economy down 11.5%, and the listed companies with money at stake."

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `https://financialgurkha.com${SECTION.path}` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `https://financialgurkha.com${SECTION.path}`,
    type: 'website',
    images: [{ url: '/cuba-report.jpg' }],
  },
}

const sections = [
  ['answer', 'The short answer'],
  ['facts', 'What is confirmed'],
  ['exposure', 'Who is exposed'],
  ['reading', 'The reporting'],
  ['timeline', 'Timeline'],
  ['watch', 'What to watch'],
  ['faq', 'Questions'],
  ['sources', 'Sources'],
] as const

function Head({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="scroll-mt-24 border-t-2 border-black pt-4 text-[13px] font-black uppercase tracking-[0.16em]">
      {children}
    </h2>
  )
}

export default async function CubaReportPage() {
  const all = await getAllPosts()
  const pick = (slugs: readonly string[]) =>
    slugs.map((s) => all.find((p) => p.slug === s)).filter((p): p is NonNullable<typeof p> => Boolean(p))
  const articles = pick(SECTION.articles)

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: TITLE,
        description: DESCRIPTION,
        url: `https://financialgurkha.com${SECTION.path}`,
        inLanguage: 'en-US',
        publisher: { '@id': 'https://financialgurkha.com/#organization' },
        hasPart: articles.map((a) => ({
          '@type': 'Article',
          headline: a.title,
          url: `https://financialgurkha.com/blog/${a.slug}`,
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: faq.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  }

  return (
    <div className={`${inter.className} bg-white text-black`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <ReportAnalytics />
      <div id="cuba-report-body" className="mx-auto max-w-[1100px] px-4 pb-24 sm:px-6">
        {/* ---------- Header ---------- */}
        <header className="border-b border-black/15 pb-10 pt-12">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-black/60">
            {SECTION.kicker} · Updated {SECTION.updated}
          </p>
          <h1 className={`${playfair.className} mt-4 text-[48px] font-semibold leading-[1.02] tracking-[-0.01em] sm:text-[72px]`}>
            {SECTION.title}
          </h1>
          <p className="mt-5 max-w-3xl text-[19px] leading-relaxed text-black/75">{SECTION.dek}</p>
          <nav aria-label="Report sections" className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[13px] font-semibold">
            {sections.map(([id, label]) => (
              <a key={id} href={`#${id}`} className="underline underline-offset-4 hover:text-black/60">
                {label}
              </a>
            ))}
          </nav>
        </header>

        <section aria-label="Latest Cuba coverage" className="mt-8 border-b border-black/15 pb-6">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-black/60">News · {newsUpdate.date}</p>
          <h2 className="mt-2 text-[24px] font-black leading-tight"><Link href={newsUpdate.href} className="underline underline-offset-4">{newsUpdate.title}</Link></h2>
          <p className="mt-2 max-w-3xl text-[16px] leading-relaxed text-black/75">{newsUpdate.description}</p>
        </section>

        {/* ---------- Short answer + numbers ---------- */}
        <section aria-labelledby="answer" className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          <div>
            <Head id="answer">The short answer</Head>
            <ul className="mt-5 space-y-4 text-[17px] leading-relaxed">
              {shortAnswer.map((line) => (
                <li key={line} className="border-l-2 border-black pl-4">
                  {line}
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-px bg-black/15 self-start">
            {numbers.map((n) => (
              <div key={n.label} className="bg-white p-4">
                <p className={`${playfair.className} text-[26px] font-semibold leading-tight`}>{n.value}</p>
                <p className="mt-1 text-[13px] leading-snug text-black/70">{n.label}</p>
                <p className="mt-2 text-[11px] text-black/45">{n.source}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- Ad: between the short answer and what is confirmed ---------- */}
        <div className="mt-10">
          <DisplayAd position="cuba_report_after_answer" slot={AD_SLOTS.afterAnswer} />
        </div>

        {/* ---------- What is confirmed ---------- */}
        <section aria-labelledby="facts" className="mt-14">
          <Head id="facts">What is confirmed</Head>
          <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-black/70">
            The main claims about the December 28 strike, and who stands behind each, as of the morning of December 30.
          </p>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left text-[14px]">
              <thead>
                <tr className="border-b-2 border-black text-[11px] font-bold uppercase tracking-[0.14em]">
                  <th className="py-2 pr-4">Claim</th>
                  <th className="py-2 pr-4">Standing</th>
                  <th className="py-2">Basis</th>
                </tr>
              </thead>
              <tbody>
                {facts.map((row) => (
                  <tr key={row.claim} className="border-b border-black/15 align-top">
                    <td className="py-3 pr-4 font-semibold">{row.claim}</td>
                    <td className="py-3 pr-4 font-semibold">{row.standing}</td>
                    <td className="py-3 text-black/80">{row.basis}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ---------- Who is exposed ---------- */}
        <section aria-labelledby="exposure" className="mt-14">
          <Head id="exposure">Who is exposed</Head>
          <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-black/70">
            Listed companies with a documented link to Cuba. This shows exposure, not a view on any stock.
          </p>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left text-[14px]">
              <thead>
                <tr className="border-b-2 border-black text-[11px] font-bold uppercase tracking-[0.14em]">
                  <th className="py-2 pr-4">Company</th>
                  <th className="py-2 pr-4">Link to Cuba</th>
                  <th className="py-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {exposure.map((row) => (
                  <tr key={row.name} className="border-b border-black/15 align-top">
                    <td className="py-3 pr-4 font-semibold">
                      <Link href={row.href} className="underline underline-offset-4 hover:text-black/60">{row.name}</Link>
                    </td>
                    <td className="py-3 pr-4 text-black/80">{row.link}</td>
                    <td className="py-3">
                      <span className="font-semibold">{row.status}</span>
                      <span className="block text-[12px] text-black/55">{row.note}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ---------- The reporting ---------- */}
        <section aria-labelledby="reading" className="mt-14">
          <Head id="reading">The reporting</Head>
          <div className="mt-6 grid gap-8 md:grid-cols-2">
            {articles.map((post, i) => {
              const img = resolveCoverImage(post.image)
              return (
                <Link key={post.slug} href={`/blog/${post.slug}`} className="group block">
                  {img ? (
                    <div className="relative aspect-[16/9] overflow-hidden bg-black/5">
                      <Image src={img.src} alt="" fill sizes="(min-width: 768px) 520px, 100vw" quality={75} className="object-cover" />
                    </div>
                  ) : null}
                  <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.14em] text-black/60">
                    {i === 0 ? 'Start here' : 'Cuba primer'}
                  </p>
                  <h3 className="mt-1 text-[24px] font-black leading-tight tracking-[-0.01em] group-hover:underline">{post.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-black/70">{post.subtitle}</p>
                  <p className="mt-2 text-[12px] text-black/50">
                    {formatNewsDate(post.date)} · {post.author}
                  </p>
                </Link>
              )
            })}
          </div>
          <div className="mt-8 border-t border-black/15 pt-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-black/60">From the news desk</p>
            <ul className="mt-3 space-y-2 text-[15px]">
              {newsLinks.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="font-semibold underline underline-offset-4 hover:text-black/60">
                    {n.label}
                  </Link>
                  <span className="text-black/55"> · {n.date}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- Timeline ---------- */}
        <section aria-labelledby="timeline" className="mt-14">
          <Head id="timeline">Timeline</Head>
          <ol className="mt-4 divide-y divide-black/15">
            {timeline.map((t) => (
              <li key={t.date} className="grid gap-1 py-4 sm:grid-cols-[150px_1fr] sm:gap-6">
                <p className="font-mono text-[13px] font-semibold">{t.date}</p>
                <div>
                  <p className="text-[16px] leading-relaxed">{t.text}</p>
                  <p className="mt-1 text-[12px] text-black/55">
                    Source:{' '}
                    {t.href.startsWith('/') ? (
                      <Link href={t.href} className="underline underline-offset-2">{t.who}</Link>
                    ) : (
                      <a href={t.href} className="underline underline-offset-2" rel="noopener noreferrer">{t.who}</a>
                    )}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* ---------- What to watch ---------- */}
        <section aria-labelledby="watch" className="mt-14">
          <Head id="watch">What to watch</Head>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-[16px] leading-relaxed">
            {watch.map((w) => (
              <li key={w}>{w}</li>
            ))}
          </ul>
        </section>

        {/* ---------- Ad: right above the questions ---------- */}
        <div className="mt-14">
          <DisplayAd position="cuba_report_above_questions" slot={AD_SLOTS.aboveQuestions} />
        </div>

        {/* ---------- FAQ ---------- */}
        <section aria-labelledby="faq" className="mt-14">
          <Head id="faq">Questions</Head>
          <dl className="mt-4 divide-y divide-black/15">
            {faq.map((f) => (
              <div key={f.q} className="py-4">
                <dt className="text-[17px] font-bold">{f.q}</dt>
                <dd className="mt-1 max-w-3xl text-[15px] leading-relaxed text-black/75">{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* ---------- Sources ---------- */}
        <section aria-labelledby="sources" className="mt-14">
          <Head id="sources">Primary sources</Head>
          <ul className="mt-4 space-y-2 text-[15px]">
            {primarySources.map((s) => (
              <li key={s.href}>
                <a href={s.href} rel="noopener noreferrer" className="underline underline-offset-4 hover:text-black/60">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-3xl border-t border-black/15 pt-5 text-[12px] leading-relaxed text-black/55">
            Educational only, not investment advice. Researched and drafted with AI assistance; government claims are attributed to
            the government making them, and our own analysis is labeled as analysis. See our{' '}
            <Link href="/legal/editorial" className="underline">editorial standards</Link>.
          </p>
        </section>
      </div>
    </div>
  )
}
