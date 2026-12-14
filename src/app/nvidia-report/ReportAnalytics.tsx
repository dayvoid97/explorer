'use client'

import { useEffect, useRef } from 'react'
import { track } from '@/app/lib/analytics'

/**
 * PostHog (and GA4) instrumentation for the /nvidia-report hub.
 *
 * Every event starts with `nvidia_report_` and carries `report: 'nvidia-report'`,
 * so the hub can be analysed on its own without mixing into article events.
 *
 *   nvidia_report_view          on load: entry section, referrer
 *   nvidia_report_section_view  first time each <h2 id> section is on screen
 *   nvidia_report_scroll_depth  25 / 50 / 75 / 90 %, once each
 *   nvidia_report_link_click    any link click: which section, where it goes
 *   nvidia_report_exit          on tab hide: max depth, engaged time, sections seen
 *
 * Engaged time pauses when the tab is hidden or idle for 30 s, as in
 * ArticleAnalytics.
 */

const REPORT = 'nvidia-report'
const DEPTH_MILESTONES = [25, 50, 75, 90] as const
const IDLE_TIMEOUT_MS = 30_000
const HEARTBEAT_MS = 5_000

function linkKind(a: HTMLAnchorElement): string {
  const href = a.getAttribute('href') || ''
  if (href.startsWith('#')) return 'jump'
  if (href.startsWith('/blog/')) return 'article'
  if (href.startsWith('/')) return 'internal'
  if (/sec\.gov/.test(href)) return 'sec_filing'
  return 'external'
}

export default function ReportAnalytics() {
  const engagedMs = useRef(0)
  const lastActivity = useRef(Date.now())
  const maxDepth = useRef(0)
  const firedDepth = useRef<Set<number>>(new Set())
  const seen = useRef<Set<string>>(new Set())
  const clicks = useRef(0)
  const startedAt = useRef(Date.now())
  const exited = useRef(false)

  useEffect(() => {
    const engaged = () => Math.round(engagedMs.current / 1000)
    const referrerHost = (() => {
      try {
        return document.referrer ? new URL(document.referrer).hostname : 'direct'
      } catch {
        return 'unknown'
      }
    })()
    const entry = window.location.hash.replace('#', '') || 'top'


    // Sections: the page's <h2 id> headings.
    const heads = Array.from(document.querySelectorAll<HTMLElement>('#nvidia-report-body h2[id]'))
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const id = (e.target as HTMLElement).id
          if (!e.isIntersecting || seen.current.has(id)) continue
          seen.current.add(id)
          track('nvidia_report_section_view', {
            report: REPORT,
            section: id,
            section_order: heads.findIndex((h) => h.id === id) + 1,
            engaged_seconds: engaged(),
          })
        }
      },
      { rootMargin: '0px 0px -40% 0px' },
    )
    heads.forEach((h) => io.observe(h))

    const markActive = () => {
      lastActivity.current = Date.now()
    }

    const onScroll = () => {
      markActive()
      const doc = document.documentElement
      const scrollable = doc.scrollHeight - window.innerHeight
      if (scrollable <= 0) return
      const pct = Math.min(100, Math.round((window.scrollY / scrollable) * 100))
      if (pct > maxDepth.current) maxDepth.current = pct
      for (const m of DEPTH_MILESTONES) {
        if (pct >= m && !firedDepth.current.has(m)) {
          firedDepth.current.add(m)
          track('nvidia_report_scroll_depth', { report: REPORT, depth_percent: m, engaged_seconds: engaged() })
        }
      }
    }

    // One delegated listener covers every link on the page.
    const onClick = (ev: MouseEvent) => {
      markActive()
      const a = (ev.target as Element | null)?.closest?.('a')
      // Only links inside the report body, not the site nav or footer.
      if (!a || !document.getElementById('nvidia-report-body')?.contains(a)) return
      clicks.current += 1
      // Section = nearest preceding <h2 id>, or "header" above the first.
      let section = 'header'
      for (const h of heads) {
        if (h.compareDocumentPosition(a) & Node.DOCUMENT_POSITION_FOLLOWING) section = h.id
      }
      track('nvidia_report_link_click', {
        report: REPORT,
        section,
        link_kind: linkKind(a),
        link_href: a.getAttribute('href') || '',
        link_text: (a.textContent || '').trim().slice(0, 100),
        engaged_seconds: engaged(),
      })
    }

    const heartbeat = setInterval(() => {
      const idle = Date.now() - lastActivity.current > IDLE_TIMEOUT_MS
      if (!document.hidden && !idle) engagedMs.current += HEARTBEAT_MS
    }, HEARTBEAT_MS)

    const onLeave = () => {
      if (document.visibilityState !== 'hidden' || exited.current) return
      exited.current = true
      track('nvidia_report_exit', {
        report: REPORT,
        max_depth_percent: maxDepth.current,
        engaged_seconds: engaged(),
        total_seconds: Math.round((Date.now() - startedAt.current) / 1000),
        sections_seen: seen.current.size,
        sections_total: heads.length,
        last_section: Array.from(seen.current).pop() ?? 'none',
        link_clicks: clicks.current,
      })
    }

    const activity: (keyof WindowEventMap)[] = ['mousemove', 'keydown', 'touchstart']
    activity.forEach((e) => window.addEventListener(e, markActive, { passive: true }))
    window.addEventListener('scroll', onScroll, { passive: true })
    document.addEventListener('click', onClick, { capture: true })
    document.addEventListener('visibilitychange', onLeave)

    // Child effects run before PostHogProvider's, which calls posthog.init, and
    // PostHog drops anything captured before init. Wait one tick so the first
    // events on a direct visit are kept.
    const start = window.setTimeout(() => {
      track('nvidia_report_view', {
        report: REPORT,
        entry_section: entry,
        deep_linked: entry !== 'top',
        referrer_host: referrerHost,
      })
      onScroll()
    }, 0)

    return () => {
      window.clearTimeout(start)
      io.disconnect()
      clearInterval(heartbeat)
      activity.forEach((e) => window.removeEventListener(e, markActive))
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('click', onClick, { capture: true })
      document.removeEventListener('visibilitychange', onLeave)
    }
  }, [])

  return null
}
