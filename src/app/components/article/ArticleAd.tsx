import FeedAd from '@/app/components/FeedAd'

/**
 * The full-size ad inside articles and briefs, in the same format as the big
 * list ads: edge to edge and 300px tall on phones, the full column on desktop.
 * Placement comes from src/app/lib/ads/article-ads.ts.
 *
 * Desktop shows every other one. The sidebar ad is always on screen there, and
 * the wider column fits twice the words in the same height, so showing them all
 * would put ads on top of ads.
 */
export function makeArticleAd({
  slot,
  position,
  bleed,
}: {
  /** AdSense ad-unit ID */
  slot: string
  /** Analytics prefix: "blog_article" gives blog_article_1, blog_article_2… */
  position: string
  /** Negative side margins that cancel the page padding on phones */
  bleed: string
}) {
  return function ArticleAd({ n }: { n: string }) {
    return (
      <FeedAd
        slot={slot}
        position={`${position}_${n}`}
        className={`not-prose my-8 ${bleed} ${Number(n) % 2 === 0 ? 'lg:hidden' : ''}`}
      />
    )
  }
}
