'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { useAdSlot } from '@/app/hooks/useAdSlot'
import { AdLabel } from '@/app/components/AdLabel'
import { detectAdblock } from '@/app/lib/adblock/detect'

/**
 * Banner above the masthead on the homepage and everything under /blog, /news
 * and /links (AdSense slot "fg-homepage-display"). Other pages don't get it.
 * It sits before the sticky header in the root layout, so it scrolls away and
 * the header stays pinned.
 *
 * Fixed sizes per screen width instead of `data-ad-format="auto"`: an auto unit
 * can come back very tall on phones and push the whole page below the fold.
 * This is AdSense's documented "set exact sizes with CSS" variant, which is why
 * the ins has no data-ad-format or data-full-width-responsive. The AdSense
 * library itself is loaded once, site-wide; this only places the slot.
 */
const SECTIONS = ['blog', 'news', 'links']

/** Analytics name for the page's placement ("home_top", "news_top"...), or null for no banner */
function placementFor(pathname: string | null) {
  if (pathname === '/') return 'home_top'
  const section = pathname?.split('/')[1] ?? ''
  return SECTIONS.includes(section) ? `${section}_top` : null
}

function Banner({ position }: { position: string }) {
  const { ref, shouldRender } = useAdSlot(position)
  const [blocked, setBlocked] = useState(false)

  // A blocked ad never reports "unfilled", so without these checks readers with an
  // ad blocker would get a tall empty band as the first thing on the page
  useEffect(() => {
    let cancelled = false
    detectAdblock().then((result) => {
      if (!cancelled && result.blocked) setBlocked(true)
    })
    return () => {
      cancelled = true
    }
  }, [])

  // Brave answers the network check with a dummy script and hides the ad with CSS
  // instead, so also look at the slot itself for the first few seconds
  useEffect(() => {
    if (!shouldRender) return
    let checks = 0
    const timer = window.setInterval(() => {
      const ins = ref.current?.querySelector('ins')
      const hidden =
        ins && ins.dataset.adStatus !== 'unfilled' && getComputedStyle(ins).display === 'none'
      if (hidden) setBlocked(true)
      if (hidden || ++checks >= 10) window.clearInterval(timer)
    }, 400)
    return () => window.clearInterval(timer)
  }, [shouldRender, ref])

  if (blocked) return null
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

export default function TopBannerAd() {
  const pathname = usePathname()
  const position = placementFor(pathname)
  // The layout survives navigation, so key by page: each page a reader opens gets its own ad
  return position ? <Banner key={pathname} position={position} /> : null
}
