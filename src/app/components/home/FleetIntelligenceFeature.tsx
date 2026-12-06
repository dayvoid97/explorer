import Link from 'next/link'
import { playfair } from '@/app/fonts'

/**
 * Homepage entry to the Fleet Intelligence special report (/fleet-intelligence).
 * A black band between the markets panel and Research. Remove the render in
 * app/page.tsx when the report is retired; the routes and articles stay.
 */
export default function FleetIntelligenceFeature({
  articles,
}: {
  articles: { slug: string; title: string }[]
}) {
  return (
    <section aria-labelledby="fleet-intelligence-feature" className="mt-14 bg-black text-white">
      <div className="grid gap-8 px-5 py-9 sm:px-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-14 lg:py-12">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/55">Special report</p>
          <h2
            id="fleet-intelligence-feature"
            className={`${playfair.className} mt-3 text-[34px] font-semibold leading-[1.05] sm:text-[46px]`}
          >
            Fleet Intelligence
          </h2>
          <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-white/75">
            NVIDIA will require its chip-fleet software of non-US neoclouds to verify where its chips are. What
            NVIDIA’s own pages say it does, what they leave unexplained, and whether it can help close the smuggling gap.
          </p>
          <Link
            href="/fleet-intelligence"
            className="mt-6 inline-block border border-white px-5 py-3 text-[11px] font-bold uppercase tracking-[0.2em] transition hover:bg-white hover:text-black"
          >
            Explore the full report →
          </Link>
        </div>
        <div className="self-end">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/55">In this report</p>
          <ul className="mt-3 divide-y divide-white/15 border-t border-white/15">
            {articles.map((a) => (
              <li key={a.slug}>
                <Link href={`/blog/${a.slug}`} className="block py-3 text-[16px] font-semibold leading-snug hover:underline">
                  {a.title}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/fleet-intelligence#timeline" className="block py-3 text-[16px] font-semibold hover:underline">
                Timeline: what NVIDIA said, and when
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
