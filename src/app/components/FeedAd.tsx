'use client'

import { useAdSlot } from '@/app/hooks/useAdSlot'
import { useAdBlocked } from '@/app/hooks/useAdBlocked'
import { AdLabel } from '@/app/components/AdLabel'

/**
 * Large ad between items in a list: posts on /blog, briefs on /news. One AdSense
 * unit repeats down each page, and each ad is requested only as the reader gets
 * near it.
 *
 * The full width of its box at a fixed height, using AdSense's "set exact sizes
 * with CSS" method: `data-ad-format="auto"` can answer with a thin strip on
 * desktop, and a fixed height keeps the items below from jumping.
 */
export default function FeedAd({
  slot,
  position,
  className = '',
}: {
  /** AdSense ad-unit ID */
  slot: string
  /** Analytics name, e.g. "blog_feed_1" */
  position: string
  /** Usually negative side margins, so the ad runs edge to edge on phones */
  className?: string
}) {
  const { ref, shouldRender } = useAdSlot(position)
  const blocked = useAdBlocked(ref, shouldRender)

  if (blocked) return null
  return (
    // `ad-slot` collapses the unit, label included, if AdSense returns no ad
    <div ref={ref} className={`ad-slot bg-[#f2f2f2] py-4 ${className}`}>
      <div className="px-3 sm:px-4">
        <AdLabel align="right" />
      </div>
      <div className="h-[300px] w-full">
        {shouldRender ? (
          <ins
            className="adsbygoogle h-[300px] w-full"
            style={{ display: 'block' }}
            data-ad-client="ca-pub-8441965953327461"
            data-ad-slot={slot}
          />
        ) : null}
      </div>
    </div>
  )
}
