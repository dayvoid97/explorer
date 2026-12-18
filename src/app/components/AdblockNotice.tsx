'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { isAutomatedClient } from '@/app/lib/analytics'
import { detectAdblock } from '@/app/lib/adblock/detect'
import { sendReaderSignal } from '@/app/lib/adblock/signal'
import { HOW_WE_MAKE_MONEY_PATH } from '@/app/components/AdLabel'

/**
 * Asks readers who block ads to allow them on this site.
 *
 * Once per page load, a few seconds in, the browser is checked for an ad
 * blocker (src/app/lib/adblock/detect.ts) and the result is counted. A reader
 * who is blocking sees a bar at the bottom of the screen. It never covers the
 * article and can be closed; closing it keeps it away for a week.
 *
 * Everything is remembered in the reader's own browser. No login, no IP.
 */

const CHECK_AFTER_MS = 3500
const SNOOZE_DAYS = 7
const SNOOZE_KEY = 'fg-ads-notice-snoozed-until'
const WAS_BLOCKING_KEY = 'fg-ads-were-blocked'

// Pages where asking for ad revenue would be out of place.
const QUIET_PATHS = /^\/legal(\/|$)/

const store = {
  get(key: string) {
    try {
      return window.localStorage.getItem(key)
    } catch {
      return null
    }
  },
  set(key: string, value: string) {
    try {
      window.localStorage.setItem(key, value)
    } catch {
      /* private mode */
    }
  },
  remove(key: string) {
    try {
      window.localStorage.removeItem(key)
    } catch {
      /* private mode */
    }
  },
}

export default function AdblockNotice() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [checking, setChecking] = useState(false)
  const [stillBlocked, setStillBlocked] = useState(false)

  useEffect(() => {
    if (isAutomatedClient()) return

    let cancelled = false
    const timer = window.setTimeout(async () => {
      const result = await detectAdblock()
      if (cancelled) return

      sendReaderSignal('adblock_check', { blocked: result.blocked, method: result.method })

      if (!result.blocked) {
        // Blocking on an earlier visit and not now: the reader allowed ads.
        if (store.get(WAS_BLOCKING_KEY)) {
          store.remove(WAS_BLOCKING_KEY)
          sendReaderSignal('adblock_recovered')
        }
        return
      }

      store.set(WAS_BLOCKING_KEY, '1')

      const snoozedUntil = Number(store.get(SNOOZE_KEY) || 0)
      if (Date.now() < snoozedUntil) return

      setOpen(true)
      sendReaderSignal('adblock_notice_shown')
    }, CHECK_AFTER_MS)

    return () => {
      cancelled = true
      window.clearTimeout(timer)
    }
  }, [])

  if (!open || QUIET_PATHS.test(pathname || '')) return null

  const dismiss = () => {
    store.set(SNOOZE_KEY, String(Date.now() + SNOOZE_DAYS * 24 * 60 * 60 * 1000))
    sendReaderSignal('adblock_notice_dismissed')
    setOpen(false)
  }

  const recheck = async () => {
    setChecking(true)
    const result = await detectAdblock()
    sendReaderSignal('adblock_notice_recheck', { blocked: result.blocked })
    if (!result.blocked) {
      store.remove(WAS_BLOCKING_KEY)
      sendReaderSignal('adblock_recovered')
      // Reload so the ad slots on this page fill.
      window.location.reload()
      return
    }
    setChecking(false)
    setStillBlocked(true)
  }

  return (
    <div
      role="region"
      aria-label="Ad blocker notice"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-white/20 bg-black text-white shadow-[0_-8px_30px_rgba(0,0,0,0.35)]"
    >
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:gap-6 sm:px-6">
        <div className="flex-1">
          <p className="text-[15px] font-semibold leading-snug">
            Financial Gurkha is free to read because of ads.
          </p>
          <p className="mt-1 text-sm leading-snug text-gray-300">
            {stillBlocked
              ? 'Ads are still blocked in this browser. Turn the blocker off for financialgurkha.com, then try again.'
              : 'Your browser is blocking them. Please allow ads on financialgurkha.com so we can keep the research open to everyone.'}{' '}
            <Link href={HOW_WE_MAKE_MONEY_PATH} className="underline underline-offset-2 hover:text-white">
              How we make money
            </Link>
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={recheck}
            disabled={checking}
            className="rounded bg-white px-4 py-2 text-sm font-semibold text-black transition hover:bg-gray-200 disabled:opacity-60"
          >
            {checking ? 'Checking…' : "I've allowed ads"}
          </button>
          <button
            type="button"
            onClick={dismiss}
            className="px-2 py-2 text-sm text-gray-300 underline underline-offset-2 transition hover:text-white"
          >
            Not now
          </button>
        </div>
      </div>
    </div>
  )
}
