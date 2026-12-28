import Link from 'next/link'
import { notFound } from 'next/navigation'
import { MDXRemote } from 'next-mdx-remote/rsc'
import { getAllPosts, getPostBySlug } from '../../lib/markdown'
import NextOrder, { NextOrderPost } from '@/app/components/article/NextOrder'
import InfoNote from '@/app/components/article/InfoNote'
import ArticleAnalytics from '@/app/components/article/ArticleAnalytics'
import {
  extractFaqs,
  makeComponents,
  sanitizeMarkdownForMdx,
  slugify,
  toIsoDate,
} from '@/app/components/article/mdx'
import PaperCard from '@/app/components/article/PaperCard'
import { getAuthor } from '@/app/lib/authors'

import { BlogPost } from './metadata'
// metadata.ts is not a Next.js special file, so its generateMetadata only runs
// if the page re-exports it. Without this, every article inherits the root
// layout's title, description and logo share image.
export { generateMetadata } from './metadata'

// Build every article at deploy time. Without this the route is dynamic, and
// each visit re-reads the file and recompiles the MDX on the server.
// A slug added later still renders on first request and is cached after.
export async function generateStaticParams() {
  const posts = await getAllPosts()
  return posts.filter((p) => p.slug).map((p) => ({ slug: p.slug }))
}
import { ShareButtons } from './share-buttons'
import { AdSenseSidebarAd } from '@/app/components/AdsenseSidebarAd'
import { makeArticleAd } from '@/app/components/article/ArticleAd'
import { placeArticleAds } from '@/app/lib/ads/article-ads'

import remarkGfm from 'remark-gfm'

// --- Table of contents -------------------------------------------------------
//
// Every article gets a table of contents. Articles with a hand-written one
// ("What's in this report" / "Table of Contents") keep it; everything else
// gets an auto-generated TOC built from the H2 headings, using the same
// slugify() the MDX renderer uses for heading anchors — so every link lands
// exactly. The nav carries id="whats-in-this-report", which is also what the
// "↑ Contents" arrows on each section link back to.

function stripMarkdownHeading(text: string): string {
  return text
    .replace(/<[^>]*>/g, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/(\*\*|__)(.*?)\1/g, '$2')
    .replace(/(\*|_)(.*?)\1/g, '$2')
    .replace(/`([^`]+)`/g, '$1')
    .trim()
}

// Boilerplate sections that don't belong in a contents list.
const TOC_EXCLUDE = /^(about this analysis|table of contents)$/i

function extractToc(content: string): { text: string; id: string }[] {
  // Ignore fenced code blocks — a "##" inside one is not a heading.
  const prose = content.replace(/```[\s\S]*?```/g, '')
  const entries: { text: string; id: string }[] = []
  for (const m of prose.matchAll(/^##\s+(.+)$/gm)) {
    const text = stripMarkdownHeading(m[1])
    if (!text || TOC_EXCLUDE.test(text)) continue
    entries.push({ text, id: slugify(text) })
  }
  return entries
}

const MANUAL_TOC_RE = /^#{2,3}\s+(what's in this report|table of contents)/im

// Full-size ads in the text (AdSense unit "fg-blogs-header-display", shared with the /blog list)
const ArticleAd = makeArticleAd({
  slot: '1069517892',
  position: 'blog_article',
  bleed: '-mx-4 sm:mx-0',
})

export default async function BlogArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params

  let post: BlogPost
  try {
    post = await getPostBySlug(slug)
  } catch {
    notFound()
  }

  // Ads start after the opening paragraph and get closer together further down
  const { content: contentWithAds } = placeArticleAds(sanitizeMarkdownForMdx(post.content))

  // Universe of articles for the "Your Next Position" order ticket
  const allPosts = await getAllPosts()
  const nextOrderPosts: NextOrderPost[] = allPosts.map((p) => ({
    slug: p.slug,
    title: p.title,
    subtitle: p.subtitle,
    date: p.date,
    image: p.image,
    categories: p.categories ?? [],
  }))

  // ---- Structured data (SEO / AEO / GEO) ----
  const url = `https://financialgurkha.com/blog/${slug}`
  const author = getAuthor(post.author)
  const faqs = extractFaqs(post.content)
  const wordCount = post.content.split(/\s+/).length
  // Articles with a hand-written TOC keep it; the rest get an auto-generated
  // one from their H2s. Either way the "↑ Contents" arrows have somewhere to go.
  const hasManualToc = MANUAL_TOC_RE.test(post.content)
  const tocEntries = hasManualToc ? [] : extractToc(post.content)
  const hasToc = hasManualToc || tocEntries.length >= 2
  // The "↑ Contents" arrows must land on the real TOC: the auto-generated nav
  // or the "### What's in this report" H3 both slugify to
  // #whats-in-this-report; a hand-written "## Table of Contents" H2 lands on
  // #table-of-contents.
  const contentsHref =
    hasManualToc && /^##\s+table of contents/im.test(post.content)
      ? '#table-of-contents'
      : '#whats-in-this-report'

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: post.title,
    description: post.subtitle,
    image: post.image ? [post.image] : undefined,
    datePublished: toIsoDate(post.date),
    dateModified: toIsoDate(post.date),
    wordCount,
    keywords: post.categories?.join(', '),
    articleSection: post.categories?.[0],
    inLanguage: 'en-US',
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    author: {
      '@type': 'Person',
      name: author.name,
      url: author.url,
      jobTitle: author.jobTitle,
      knowsAbout: author.knowsAbout,
      sameAs: author.sameAs,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Financial Gurkha',
      url: 'https://financialgurkha.com',
      logo: {
        '@type': 'ImageObject',
        url: 'https://financialgurkha.com/logo.png',
      },
      location: {
        '@type': 'Place',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'New York',
          addressRegion: 'NY',
          addressCountry: 'US',
        },
      },
    },
  }

  const faqSchema =
    faqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: { '@type': 'Answer', text: f.answer },
          })),
        }
      : null

  // Spotlight Books posts are book reviews. Marking them up as a Review of a
  // Book lets search and answer engines treat the page as "what Financial
  // Gurkha says about this book", alongside the NewsArticle markup above.
  const reviewSchema = post.book
    ? {
        '@context': 'https://schema.org',
        '@type': 'Review',
        name: post.title,
        url,
        datePublished: toIsoDate(post.date),
        author: { '@type': 'Person', name: author.name, url: author.url },
        publisher: {
          '@type': 'Organization',
          name: 'Financial Gurkha',
          url: 'https://financialgurkha.com',
        },
        itemReviewed: {
          '@type': 'Book',
          name: post.book.title,
          author: {
            '@type': 'Person',
            name: post.book.author,
            ...(post.book.authorAffiliation
              ? { affiliation: { '@type': 'Organization', name: post.book.authorAffiliation } }
              : {}),
          },
          publisher: { '@type': 'Organization', name: post.book.publisher },
          datePublished: String(post.book.year),
          ...(post.book.pages ? { numberOfPages: post.book.pages } : {}),
        },
        ...(post.reviewSource
          ? {
              citation: {
                '@type': 'Review',
                name: post.reviewSource.title,
                author: { '@type': 'Person', name: post.reviewSource.author },
                publisher: { '@type': 'Organization', name: post.reviewSource.publication },
                ...(post.reviewSource.url ? { url: post.reviewSource.url } : {}),
              },
            }
          : {}),
      }
    : null

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://financialgurkha.com' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://financialgurkha.com/blog' },
      { '@type': 'ListItem', position: 3, name: post.title, item: url },
    ],
  }

  return (
    // <<< MODIFIED: Use a flexible container for responsive two-column layout >>>
    <div className="mx-auto max-w-7xl p-4 sm:p-8">
      {/* Structured data — read by Google, and by AI answer engines deciding
          which source to cite. FAQPage is the one that earns direct quotes. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      {reviewSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewSchema) }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <ArticleAnalytics slug={slug} wordCount={wordCount} />

      <div className="grid grid-cols-1 lg:grid-cols-4 lg:gap-8">
        {/* Main Content Area (takes 3/4 space on large screens) */}
        <main className="lg:col-span-3">
          <Link
            href="/blog"
            className="inline-flex items-center bg-red-700 hover:text-gray-900 mb-8 transition"
          >
            <span className="mr-2">←</span>
            Back to Blog
          </Link>

          <h1 className="text-4xl font-bold mb-2">{post.title}</h1>
          <h2 className="text-lg  mb-4">{post.subtitle}</h2>

          {/* Visible byline. The Person schema above is invisible to readers,
              and a finance article with no attributable human on the page is
              exactly what an E-E-A-T review flags. The link is the same URL the
              structured data points at, so machine and reader agree. */}
          <div className="mb-5 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm text-gray-600">
            <span>
              By{' '}
              <Link
                href={new URL(author.url).pathname}
                className="font-semibold text-black underline decoration-1 underline-offset-4 hover:text-green-600 transition"
              >
                {author.name}
              </Link>
            </span>
            <span className="text-gray-400">·</span>
            <span>{author.role}</span>
            <span className="text-gray-400">·</span>
            <time dateTime={toIsoDate(post.date)}>{post.date}</time>
          </div>

          <div className="mb-6 flex flex-wrap gap-2">
            {post.categories.map((cat) => (
              <span key={cat} className="text-sm bg-gray-200 px-2 py-1 rounded-full text-gray-700">
                {cat}
              </span>
            ))}
          </div>
          <ShareButtons title={post.title} subtitle={post.subtitle} />

          {tocEntries.length >= 2 && (
            <nav
              aria-label="Table of contents"
              id="whats-in-this-report"
              className="max-w-3xl mb-8 mt-8 scroll-mt-24 rounded-lg border border-gray-200 bg-stone-50 p-5 sm:p-6"
            >
              <p
                className="mb-4 text-sm font-bold uppercase"
                style={{ letterSpacing: '0.18em', color: '#C9A24B' }}
              >
                What&apos;s in this report
              </p>
              <ol className="space-y-2.5">
                {tocEntries.map((e) => (
                  <li key={e.id}>
                    <a
                      href={`#${e.id}`}
                      className="text-[17px] font-semibold text-black underline decoration-1 underline-offset-4 hover:text-green-700 transition"
                      style={{ fontFamily: "'Freight Big Pro', Georgia, serif" }}
                    >
                      {e.text}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          <article className="prose prose-lg  mt-8 max-w-3xl">
            <MDXRemote
              source={contentWithAds}
              components={{
                ...makeComponents(hasToc, contentsHref),
                ArticleAd,
                Info: InfoNote,
                Paper: PaperCard,
              }}
              options={{
                mdxOptions: {
                  remarkPlugins: [remarkGfm],
                },
              }}
            />
          </article>

          {/* Your Next Position — interactive read-next order ticket */}
          <div className="max-w-3xl">
            <NextOrder posts={nextOrderPosts} currentSlug={slug} />
          </div>
        </main>

        {/* Sidebar Ad Area (takes 1/4 space on large screens) */}
        <aside className="hidden lg:block lg:col-span-1 mt-8 lg:mt-[100px]">
          <AdSenseSidebarAd />
        </aside>
      </div>
    </div>
  )
}
