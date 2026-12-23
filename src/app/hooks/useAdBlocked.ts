'use client'

import { useEffect, useState, type RefObject } from 'react'
import { detectAdblock, type AdblockResult } from '@/app/lib/adblock/detect'

// One check per page load, shared by every slot that asks
let detection: Promise<AdblockResult> | null = null

/**
 * True once an ad slot is known to be blocked, so its reserved space can be
 * removed. A blocked ad never reports "unfilled", so without this readers with
 * an ad blocker get tall empty boxes.
 */
export function useAdBlocked(ref: RefObject<HTMLElement | null>, shouldRender: boolean) {
  const [blocked, setBlocked] = useState(false)

  useEffect(() => {
    let cancelled = false
    detection ??= detectAdblock()
    detection.then((result) => {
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

  return blocked
}
