// Content for Anthropic Reporting (/anthropic-report), Financial Gurkha's
// running Anthropic desk. Every Anthropic report, primer and data piece is
// listed here. Figures trace to the sources named on each row: Anthropic's
// final prospectus (Form 424B4, EDGAR, Nov 18, 2026, pp. 317-319 for the
// lockup schedule), Reuters Dec 14, 2026, Barron's Dec 13, 2026, and
// Rhodium Group estimates via CNBC. Do not add a claim here that is not
// sourced. Commitments are not funded cash; ARR is a run-rate, not audited
// revenue; inference is labeled as inference. Research is prepared with AI
// assistance and verified against the cited sources before publication.

export const SECTION = {
  path: '/anthropic-report',
  title: 'Anthropic Reporting',
  kicker: 'The Anthropic desk',
  dek: "Financial Gurkha's running coverage of Anthropic: the record IPO, the 23-date lockup calendar freeing about 15.5 billion shares, who owns ANT and who controls it, the revenue, the compute deals and the valuation. Built from the prospectus and filings, with sources and fences on every number.",
  updated: 'December 14, 2026',
  // Posts shown in the section, in reading order: filing/IPO, ownership and
  // control, lockup, revenue, balance sheet, compute, pay, products, valuation.
  articles: [
    'anthropic-s1-ipo-filing-complete-analysis',
    'anthropic-ipo-pricing-tonight-guide',
    'who-controls-anthropic-share-classes-long-term-benefit-trust',
    'anthropic-lockup-calendar-who-owns-ant',
    'anthropic-revenue-growth-2023-2026-quarterly-annual',
    'anthropic-balance-sheet-cash-flow-depreciation',
    'anthropic-compute-deals-google-amazon-broadcom-nvidia-amd-microsoft',
    'anthropic-executive-compensation-dario-daniela-amodei-pay',
    'anthropic-virtual-collaborators-claude-products-customer-results',
    'anthropic-ipo-risk-factors-discount-rate-valuation',
    'anthropic-ipo-2-trillion-valuation-opportunity-cost-treasury-yields',
  ],
  related: [],
} as const

export const shortAnswer = [
  'Anthropic priced its IPO at $83 in November 2026, selling 980 million shares and raising about $81-93 billion gross, plus a $26.0 billion concurrent placement of 313,253,007 Class N shares to seven suppliers at the IPO price (final prospectus, EDGAR).',
  'ANT closed Friday Dec 11 at $121.64, up 4.68% and about 47% above the IPO price, then slipped 2.6% to $118.45 in Monday premarket even as underwriting banks initiated coverage broadly bullish off the quiet period (Reuters, Dec 14).',
  'The lockup calendar has 23 release dates freeing about 15.5 billion shares through November 2027. Next step: up to 303 million shares unlock Tuesday Dec 15, taking the running eligible total to 618 million. Eligibility is a ceiling, not selling.',
  'Ownership is not control: Amazon (14.6%) and Google (13.4%) hold zero-vote Class N shares, while the founders single Class F share carries 50.1% of the votes and the Long-Term Benefit Trust Class T share elects a board majority.',
] as const

export const numbers = [
  { value: '$83', label: 'IPO price, November 2026; 980 million shares sold, about $81-93B gross', source: 'Final prospectus (424B4)' },
  { value: '$121.64', label: 'Friday Dec 11 close, +4.68%, about 47% above IPO; Monday premarket $118.45, -2.6%', source: 'Reuters, Dec 14, 2026' },
  { value: '303M', label: 'shares unlock Tuesday Dec 15 (day 27), about $36.9B at Friday close; running total 618M', source: 'Prospectus pp. 317-319' },
  { value: 'about 15.5B', label: 'shares behind the 23-date lockup calendar through Nov 2027; float ceiling 980M to 16.46B', source: 'Final prospectus (424B4)' },
  { value: '$26.0B', label: 'concurrent placement: 313,253,007 Class N shares to Google, Nvidia, AMD, Broadcom, Micron, Microsoft, TSMC; no contractual lockup', source: 'Final prospectus (424B4)' },
  { value: 'about $65B', label: 'revenue run-rate estimate; ARR is a run-rate, not audited revenue', source: 'Rhodium Group via CNBC' },
  { value: '50.1%', label: 'of votes on the founders single Class F share; Amazon and Google hold zero votes', source: 'Final prospectus (424B4)' },
] as const

export const scoreboard = [
  { measure: 'IPO', value: '$83, 980M shares, about $81-93B gross (Nov 2026)', source: 'Final prospectus (424B4)' },
  { measure: 'Concurrent placement', value: '$26.0B, 313,253,007 Class N shares, 7 suppliers, no lockup', source: 'Final prospectus (424B4)' },
  { measure: 'ANT price', value: '$121.64 Fri Dec 11 (+4.68%); $118.45 Mon premarket (-2.6%)', source: 'Reuters, Dec 14, 2026' },
  { measure: 'Series G (Feb 2026)', value: '$30B at $380B valuation', source: 'Company announcement' },
  { measure: 'Series H (May 2026)', value: '$65B at $965B; includes about $15B prior hyperscaler commitments', source: 'Company announcement' },
  { measure: 'Revenue run-rate', value: 'about $65B ARR estimate, not audited revenue', source: 'Rhodium Group via CNBC' },
  { measure: 'Largest owners', value: 'Amazon 14.6%, Google 13.4%, founders about 12.7%, Benefit Fund 6.4%', source: 'Final prospectus (424B4)' },
  { measure: 'Control', value: 'Class F 50.1% of votes; Class T elects board majority', source: 'Final prospectus (424B4)' },
  { measure: 'Lockup calendar', value: '23 dates, about 15.5B shares, through Nov 2027', source: 'Prospectus pp. 317-319' },
  { measure: 'Next unlock', value: '303M shares Tue Dec 15; 618M running eligible', source: 'Prospectus pp. 317-319' },
  { measure: 'Index entry', value: 'Russell 1000 Dec 14; Nasdaq-100 Dec 21, 2026', source: 'Index announcements via reporting' },
] as const

export const newsLinks = [
  { label: 'Anthropic Stock Lockup Dec 15: 303 Million Shares Unlock, PPI Lands Same Morning', href: '/news/2026-12-14-anthropic-lockup-dec-15-303-million-shares-ppi', date: 'Dec 14, 2026' },
  { label: 'Anthropic prices at $83, largest IPO', href: '/news/2026-11-18-anthropic-prices-83-largest-ipo', date: 'Nov 18, 2026' },
  { label: 'Anthropic IPO terms', href: '/news/2026-11-10-anthropic-ipo-terms', date: 'Nov 10, 2026' },
  { label: 'Broadcom-Anthropic $63 billion financing', href: '/news/2026-10-27-broadcom-anthropic-63-billion-financing', date: 'Oct 27, 2026' },
] as const

export const watch = [
  'Tuesday Dec 15, 2026: up to 303 million shares unlock (day 27) the same morning November PPI prints, consensus about 5.8% year over year (Barron\u2019s).',
  'Dec 21, 2026: Nasdaq-100 entry, forced index buying against unlock supply; Russell 1000 entry was Dec 14.',
  'Jan 5, 2027: another 303 million shares; Jan 19 and Feb 2: 353 million each, running total about 1.63 billion.',
  'After full-year 2026 results: 1.7 billion shares release, then five steps of 480 million; employees can sell up to another 35%.',
  'Day-180 step by May 17, 2027: 3.0 billion shares, the largest single release; founders can sell up to 29% from here.',
  'Hedging valve from day 195 (about June 1, 2027): up to 20% of still-locked shares, about 719 million; hedging is not selling, but counterparties typically short.',
  'Greenshoe: up to 147 million additional shares at $83 if exercised, new supply straight into the float.',
] as const

export const faq = [
  { q: 'When do Anthropic shares unlock?', a: 'On 23 dates through November 2027, per the prospectus schedule (pp. 317-319). Up to 303 million shares freed on day 27, Dec 15, 2026; another 303 million on Jan 5, 2027; 353 million each on Jan 19 and Feb 2; 3.0 billion at the day-180 step by May 17, 2027; about 15.5 billion in total. Eligibility is a ceiling, not a requirement to sell.' },
  { q: 'Who owns Anthropic?', a: 'Amazon holds 1,936,452,353 Class N shares (14.6%, zero votes), Google 1,774,959,745 (13.4%, zero votes), the seven co-founders about 1.67 billion Class A combined (about 12.7%), and the Anthropic Public Benefit Fund 846,840,960 Class N (6.4%), per the final prospectus.' },
  { q: 'Who controls Anthropic?', a: 'The founders single Class F share carries 50.1% of voting power on general matters with no economic rights, and the Long-Term Benefit Trust single Class T share elects a majority of the board. Class N converts to voting Class A only on transfer to an unaffiliated buyer.' },
  { q: 'How big was the Anthropic IPO?', a: '980 million shares at $83 in November 2026, about $81-93 billion gross depending on the underwriters option, plus a $26.0 billion concurrent placement of 313,253,007 Class N shares to seven suppliers at the IPO price, with no contractual lockup.' },
  { q: 'What is Anthropic revenue?', a: 'Rhodium Group estimates about $65 billion of annualized recurring revenue. ARR is a run-rate, a recent month multiplied by twelve, not audited annual revenue; our revenue report traces the filed quarterly series.' },
  { q: 'What is published on this desk?', a: 'Every Financial Gurkha report on Anthropic: the S-1 and IPO, ownership and control, the lockup calendar, revenue, balance sheet, compute deals, executive pay, products and valuation, collected here with an updated scoreboard.' },
] as const

export const primarySources = [
  { label: 'Anthropic final prospectus (Form 424B4), Nov 18, 2026 (SEC EDGAR)', href: 'https://www.sec.gov/Archives/edgar/data/2130357/000162828026074944/anthropicpbc-424b4.htm' },
  { label: 'Reuters, Wall Street bullish on Anthropic as analysts initiate coverage after IPO, Dec 14, 2026', href: 'https://www.reuters.com/business/wall-street-bullish-anthropic-analysts-initiate-coverage-after-ipo-2026-12-14/' },
  { label: 'SEC EDGAR full-text and XBRL filing data', href: 'https://www.sec.gov/edgar/search/' },
] as const

export const AD_SLOTS = {
  afterAnswer: '9285292529', // ad-unit-inside-report
  aboveQuestions: '',
} as const
