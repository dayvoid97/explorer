'use client'

import posthog from 'posthog-js'
import { isTrackableEnvironment } from '@/app/lib/analytics'

/**
 * Report an ad-blocker event through our own domain.
 *
 * The usual `track()` helper sends straight to PostHog and GA4, and the same
 * blockers that hide ads block those hosts too. Readers with a blocker would
 * mostly vanish from the very count meant to measure them. So these few events
 * go to /api/reader-signal, which passes them to PostHog from the server.
 *
 * No IP address is stored: the relay tells PostHog to skip IP and location.
 */

export type ReaderSignal =
  | 'adblock_check'
  | 'adblock_notice_shown'
  | 'adblock_notice_dismissed'
  | 'adblock_notice_recheck'
  | 'adblock_recovered'

export function sendReaderSignal(
  event: ReaderSignal,
  props: Record<string, string | number | boolean> = {}
) {
  if (!isTrackableEnvironment()) return

  let id = ''
  try {
    id = posthog.get_distinct_id() || ''
  } catch {
    /* PostHog not started */
  }
  if (!id) return

  try {
    fetch('/api/reader-signal', {
      method: 'POST',
      keepalive: true,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ event, id, path: window.location.pathname, props }),
    }).catch(() => {})
  } catch {
    // Never break the page for a measurement.
  }
}
