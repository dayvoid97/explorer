'use client'

import { usePathname } from 'next/navigation'
import { useAdSlot } from '@/app/hooks/useAdSlot'
import { AdLabel } from '@/app/components/AdLabel'

/**
 * Banner above the masthead, homepage only (AdSense slot "fg-homepage-display").
 * It sits before the sticky header in the root layout, so it scrolls away and
 * the header stays pinned.
 *
 * Fixed sizes per screen width instead of `data-ad-format="auto"`: an auto unit
 * can come back very tall on phones and push the whole page below the fold.
 * This is AdSense's documented "set exact sizes with CSS" variant, which is why
 * the ins has no data-ad-format or data-full-width-responsive. The AdSense
 * library itself is loaded once, site-wide; this only places the slot.
 */
function Banner() {
  const { ref, shouldRender } = useAdSlot('home_top')
  return (
    // `ad-slot` collapses the whole band, label included, if AdSense returns no ad
    <div ref={ref} className="ad-slot w-full border-b border-black/10 bg-[#f2f2f2] py-3">
      {/* 63.125rem = 1010px. In rem, like `md`, so Tailwind orders it after `md` and it wins */}
      <div className="min-[63.125rem]:w-[970px] mx-auto w-[320px] md:w-[728px]">
        <AdLabel align="right" />
        {/* The size is reserved up front so the page doesn't jump when the ad fills */}
        <div className="min-[63.125rem]:h-[250px] h-[100px] md:h-[90px]">
          {shouldRender ? (
            <ins
              className="adsbygoogle min-[63.125rem]:h-[250px] min-[63.125rem]:w-[970px] h-[100px] w-[320px] md:h-[90px] md:w-[728px]"
              style={{ display: 'inline-block' }}
              data-ad-client="ca-pub-8441965953327461"
              data-ad-slot="6225768937"
            />
          ) : null}
        </div>
      </div>
    </div>
  )
}

export default function HomeTopAd() {
  // Mounting the banner only on "/" means a fresh slot each time a reader returns
  return usePathname() === '/' ? <Banner /> : null
}
