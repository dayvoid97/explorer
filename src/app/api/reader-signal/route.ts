/**
 * First-party relay for the ad-blocker events (see src/app/lib/adblock/signal.ts).
 *
 * Accepts a fixed list of event names and forwards them to PostHog from the
 * server, because the browser's direct line to PostHog is blocked by the same
 * tools being measured. Stores nothing itself, and tells PostHog not to record
 * the IP address or derive a location from it.
 */

const TOKEN = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN || process.env.NEXT_PUBLIC_POSTHOG_KEY
const HOST = process.env.NEXT_PUBLIC_POSTHOG_HOST || 'https://us.i.posthog.com'

const EVENTS = new Set([
  'adblock_check',
  'adblock_notice_shown',
  'adblock_notice_dismissed',
  'adblock_notice_recheck',
  'adblock_recovered',
])

const BOT_UA = /bot|crawler|spider|headless|puppeteer|playwright|selenium|curl|wget|python|axios|node-fetch|go-http|lighthouse|preview/i

const empty = () => new Response(null, { status: 204 })

export async function POST(request: Request) {
  if (!TOKEN) return empty()
  if (BOT_UA.test(request.headers.get('user-agent') || '')) return empty()

  let body: { event?: unknown; id?: unknown; path?: unknown; props?: unknown }
  try {
    body = await request.json()
  } catch {
    return empty()
  }

  const { event, id, path } = body
  if (typeof event !== 'string' || !EVENTS.has(event)) return empty()
  if (typeof id !== 'string' || id.length < 8 || id.length > 100) return empty()

  // Only short, flat values get through.
  const props: Record<string, string | number | boolean> = {}
  if (body.props && typeof body.props === 'object') {
    for (const [k, v] of Object.entries(body.props as Record<string, unknown>).slice(0, 10)) {
      if (typeof v === 'boolean' || typeof v === 'number') props[k.slice(0, 40)] = v
      else if (typeof v === 'string') props[k.slice(0, 40)] = v.slice(0, 100)
    }
  }

  const pathname = typeof path === 'string' ? path.slice(0, 300) : ''

  try {
    await fetch(`${HOST}/i/v0/e/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        api_key: TOKEN,
        event,
        distinct_id: id,
        properties: {
          ...props,
          $current_url: `https://financialgurkha.com${pathname}`,
          $pathname: pathname,
          $process_person_profile: false,
          $geoip_disable: true,
          $ip: '0.0.0.0',
          via: 'reader-signal',
        },
      }),
    })
  } catch {
    // PostHog unreachable: drop the event.
  }

  return empty()
}
