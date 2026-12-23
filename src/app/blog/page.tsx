import { Fragment } from 'react'
import Link from 'next/link'
import { getAllPosts } from '../lib/markdown'
import { resolveCoverImage as cover } from '../lib/cover-image'
import { BlogPost } from './[slug]/metadata'
import FeedAd from '../components/FeedAd'

// A large ad (AdSense unit "fg-blogs-header-display") follows every third post
const POSTS_PER_AD = 3
const FEED_AD_SLOT = '1069517892'

export const metadata = {
  title: 'Markets Research & Equity Valuations',
  description:
    'Every Financial Gurkha analysis: valuations, earnings breakdowns, Federal Reserve coverage, commodities and crypto research. Written from New York City.',
  alternates: { canonical: 'https://financialgurkha.com/blog' },
  openGraph: {
    title: 'Markets Research & Equity Valuations | Financial Gurkha',
    description:
      'Intrinsic valuations, earnings breakdowns from primary SEC filings, and macro analysis. New York City.',
    url: 'https://financialgurkha.com/blog',
    type: 'website',
  },
}

export default async function BlogListPage() {
  const posts: Omit<BlogPost, 'content'>[] = await getAllPosts()

  // Sort posts descending by date (most recent first)
  const sortedPosts = [...posts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  )

  return (
    <main className="mx-auto max-w-3xl px-4">
      {/* No visible title; kept for screen readers and search engines */}
      <h1 className="sr-only">Financial Gurkha Blogs</h1>

      <div className="space-y-8">
        {sortedPosts.map((post, i) => (
          <Fragment key={post.slug || post.date}>
            <Link
              href={`/blog/${post.slug}`}
              className="block hover:opacity-90 transition"
            >
              {cover(post.image) && (
                <div className="relative h-80 w-full">
                  <img
                    src={cover(post.image)!.src}
                    alt={post.title}
                    loading={i === 0 ? 'eager' : 'lazy'}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </div>
              )}
              <div className="py-4">
                <h2
                  className="text-2xl font-semibold mb-2"
                  style={{
                    fontFamily: "'Freight Big Pro', serif",
                    fontWeight: 800,
                    letterSpacing: '-0.05rem',
                  }}
                >
                  {post.title}
                </h2>
                <div className="mb-3 flex flex-wrap gap-2">
                  <span
                    className="text-sm bg-gray-100 px-2 py-1 rounded-full text-gray-700"
                    style={{
                      fontFamily: "'Roboto Mono', monospace",
                      fontWeight: 400,
                      fontStyle: 'normal',
                      letterSpacing: '-0.05rem',
                    }}
                  >
                    {post.author}
                  </span>
                  <span
                    className="text-sm bg-gray-100 px-2 py-1 rounded-full text-gray-700"
                    style={{
                      fontFamily: "'Roboto Mono', monospace",
                      fontWeight: 400,
                      fontStyle: 'normal',
                      letterSpacing: '-0.05rem',
                    }}
                  >
                    {post.date}
                  </span>
                </div>

                <p
                  className="mb-3"
                  style={{
                    fontFamily: 'Helvetica',
                    fontWeight: 400,
                    fontStyle: 'normal',
                  }}
                >
                  {post.subtitle}
                </p>
                <div
                  className="flex flex-wrap gap-2"
                  style={{
                    fontFamily: "'Roboto Mono', monospace",
                    fontWeight: 400,
                    fontStyle: 'normal',
                    letterSpacing: '-0.05rem',
                  }}
                >
                  {post.categories?.map((cat) => (
                    <span
                      key={cat}
                      className="text-sm bg-gray-100 px-2 py-1 rounded-full text-gray-700"
                    >
                      {cat}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
            {(i + 1) % POSTS_PER_AD === 0 && i < sortedPosts.length - 1 ? (
              <FeedAd
                slot={FEED_AD_SLOT}
                position={`blog_feed_${(i + 1) / POSTS_PER_AD}`}
                className="-mx-4 sm:mx-0"
              />
            ) : null}
          </Fragment>
        ))}
      </div>
    </main>
  )
}
