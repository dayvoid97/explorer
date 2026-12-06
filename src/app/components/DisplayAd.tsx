'use client'

import { useAdSlot } from '@/app/hooks/useAdSlot'
import { AdLabel } from '@/app/components/AdLabel'

/**
 * A responsive AdSense display unit for editorial pages. Loads through the
 * shared useAdSlot hook (viewport-gated, queue-safe, skipped when hidden).
 *
 * `slot` is the AdSense ad-unit ID. While it is empty the component renders
 * nothing at all: no request, no label, no reserved space.
 */
export default function DisplayAd({
  position,
  slot,
  minHeight = 280,
}: {
  /** Analytics name for the placement, e.g. "fleet_intelligence_after_answer" */
  position: string
  slot: string
  minHeight?: number
}) {
  const { ref, shouldRender } = useAdSlot(position)
  if (!slot) return null
  return (
    // `ad-slot` collapses the unit, label included, if AdSense returns no ad
    <div ref={ref} className="ad-slot">
      <AdLabel align="right" />
      <div style={{ minHeight }}>
        {shouldRender ? (
          <ins
            className="adsbygoogle"
            style={{ display: 'block' }}
            data-ad-client="ca-pub-8441965953327461"
            data-ad-slot={slot}
            data-ad-format="auto"
            data-full-width-responsive="true"
          />
        ) : null}
      </div>
    </div>
  )
}
