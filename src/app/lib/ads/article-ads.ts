/**
 * Where ads go inside an article or a news brief.
 *
 * The idea: a reader who gets past the opening paragraph usually means to
 * finish. So nothing interrupts the opening, the first ad comes right after it,
 * and the gap between ads then shrinks the further down the reader goes.
 *
 * Distances are in words of reading, with images, tables and headings counted
 * as the space they take. On a phone, 100 words is roughly 500px of scrolling.
 */

/** Reading distance from each ad to the next. The last value repeats to the end. */
export const AD_GAPS = [320, 280, 240, 220]

/**
 * Most ads in one article. Longer pieces stretch every gap to fit, so the ads
 * still reach the end instead of running out halfway.
 */
export const MAX_ARTICLE_ADS = 20

/** No ad this close to the end of the article body. */
const TAIL_WORDS = 120
/** The opening paragraph is the first real one, not a kicker or a byline. */
const OPENING_MIN_WORDS = 15

// Reference sections: nobody reads them through, so no ads from here on
const CLOSING_RE =
  /^(#{2,4}\s+|>\s*\*\*)\**((external |primary )?sources?\b|also today|related coverage|references\b|about the author|about this analysis|read the research|disclosures?\b|disclaimer|methodology)/i
const CONTENTS_RE = /^#{2,4}\s+(what['’]s in this report|table of contents)/i

const BYLINE_RE = /^[*_]*By\s+[A-Z]/

const isHeading = (b: string) => /^#{1,6}\s/.test(b)
const isRule = (b: string) => /^(-{3,}|\*{3,}|_{3,})$/.test(b)
const isImage = (b: string) => /^!\[[^\]]*\]\([^)]*\)$/.test(b)
const isTable = (b: string) => /^\|/.test(b)
const isList = (b: string) => /^([-*+]|\d+[.)])\s/.test(b)
const isQuote = (b: string) => /^>/.test(b)
const isTag = (b: string) => /^<\/?[A-Za-z]/.test(b)
const isProse = (b: string) =>
  !isHeading(b) && !isRule(b) && !isImage(b) && !isTable(b) && !isList(b) && !isQuote(b) && !isTag(b)

const words = (s: string) => s.split(/\s+/).filter(Boolean).length

/** Reading distance a block takes up. */
function distance(block: string) {
  if (isRule(block)) return 10
  if (isImage(block)) return 45
  if (isHeading(block)) return words(block) + 15
  if (isTable(block)) return words(block.replace(/[|:-]+/g, ' '))
  return words(block)
}

/**
 * Split into blocks at blank lines, keeping fenced code whole. Indented blocks
 * belong to the list item above them, so they stay attached to it.
 */
function toBlocks(content: string): string[] {
  const out: string[] = []
  let inFence = false
  for (const part of content.split(/\n{2,}/)) {
    if (out.length && (inFence || /^(\s{2,}|\t)\S/.test(part))) out[out.length - 1] += `\n\n${part}`
    else out.push(part)
    if (((part.match(/^\s*(```|~~~)/gm) ?? []).length % 2) === 1) inFence = !inFence
  }
  return out
}

/** Can an ad sit between these two blocks without splitting something that belongs together? */
function canSplit(before: string, after: string) {
  if (isHeading(before) || isRule(before) || isImage(before) || isTag(before)) return false
  // "The numbers are:" belongs to what follows it
  if (/[:：]\**$/.test(before)) return false
  if (isList(before) && isList(after)) return false
  if (isQuote(before) && isQuote(after)) return false
  // A short line right after (byline, caption, note) belongs to the block above
  if (isProse(after) && (words(after) < 15 || BYLINE_RE.test(after))) return false
  return true
}

export type ArticleAdPlan = { content: string; ads: number }

/**
 * Adds `<ArticleAd n="1" />`, `<ArticleAd n="2" />`… to markdown as blocks of their own.
 * The number is a string because next-mdx-remote drops `{…}` props.
 */
export function placeArticleAds(content: string): ArticleAdPlan {
  const blocks = toBlocks(content.trim())
  const text = blocks.map((b) => b.trim())

  const closing = text.findIndex((b) => CLOSING_RE.test(b))
  const end = closing > 0 ? closing : blocks.length

  const opening = text.findIndex((b, i) => i < end && isProse(b) && words(b) >= OPENING_MIN_WORDS)
  if (opening < 0) return { content, ads: 0 }

  // The contents list is for navigating, so it is no place for an ad either
  const contents = text.findIndex((b) => CONTENTS_RE.test(b))
  const inContents = (i: number) => contents >= 0 && (i === contents || i === contents + 1)

  const total = text.slice(opening + 1, end).reduce((sum, b) => sum + distance(b), 0)
  const gap = (n: number) => AD_GAPS[Math.min(n, AD_GAPS.length - 1)]
  const planned = Array.from({ length: MAX_ARTICLE_ADS - 1 }, (_, n) => gap(n)).reduce((a, b) => a + b, 0)
  const stretch = Math.max(1, (total - TAIL_WORDS) / (planned + gap(MAX_ARTICLE_ADS)))

  const adAfter = new Set<number>()
  let read = 0 // since the opening paragraph
  let since = Infinity // since the last ad; the first may go as soon as the opening ends
  for (let i = opening; i < end - 1 && adAfter.size < MAX_ARTICLE_ADS; i++) {
    if (i > opening) {
      read += distance(text[i])
      since += distance(text[i])
    }
    const due = adAfter.size === 0 || since >= gap(adAfter.size - 1) * stretch
    if (!due || inContents(i) || total - read < TAIL_WORDS) continue
    if (!canSplit(text[i], text[i + 1])) continue
    adAfter.add(i)
    since = 0
  }

  let n = 0
  const withAds = blocks.flatMap((b, i) => (adAfter.has(i) ? [b, `<ArticleAd n="${++n}" />`] : [b]))
  return { content: withAds.join('\n\n'), ads: n }
}
