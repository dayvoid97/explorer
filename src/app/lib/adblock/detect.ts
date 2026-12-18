'use client'

/**
 * Is this browser blocking ads?
 *
 * Runs in the browser because that is the only place the answer exists: a
 * blocker works inside the reader's browser, and the server sees the same page
 * request either way. Two independent signals, either of which is enough:
 *
 * 1. NETWORK. Ask for the AdSense library. Blockers (extensions, Brave Shields,
 *    DNS filters such as Pi-hole) refuse the request, and the fetch rejects.
 *    `no-cors` is enough: we only need to know whether the request was allowed.
 * 2. COSMETIC. Insert an element named the way ads are named. Blockers that
 *    hide ads by CSS rule collapse it.
 *
 * Offline readers are not counted as blocking.
 */

const AD_LIBRARY = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js'

export type AdblockResult = { blocked: boolean; method: 'network' | 'cosmetic' | 'none' }

async function networkBlocked(): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return false
  try {
    await fetch(AD_LIBRARY, { method: 'HEAD', mode: 'no-cors', cache: 'no-store' })
    return false
  } catch {
    // A dropped connection also rejects; only call it a block while online.
    return navigator.onLine !== false
  }
}

async function cosmeticBlocked(): Promise<boolean> {
  const bait = document.createElement('div')
  bait.className = 'adsbox ad-banner ad-placement pub_300x250 textads'
  bait.setAttribute('aria-hidden', 'true')
  bait.style.cssText =
    'position:absolute;left:-9999px;top:-9999px;width:1px;height:1px;pointer-events:none;'
  document.body.appendChild(bait)
  // Give cosmetic filters a moment to apply.
  await new Promise((r) => setTimeout(r, 150))
  const hidden =
    bait.offsetParent === null ||
    bait.offsetHeight === 0 ||
    getComputedStyle(bait).display === 'none' ||
    getComputedStyle(bait).visibility === 'hidden'
  bait.remove()
  return hidden
}

export async function detectAdblock(): Promise<AdblockResult> {
  const [network, cosmetic] = await Promise.all([networkBlocked(), cosmeticBlocked()])
  if (network) return { blocked: true, method: 'network' }
  if (cosmetic) return { blocked: true, method: 'cosmetic' }
  return { blocked: false, method: 'none' }
}
