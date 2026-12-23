// Content for US vs China AI (/us-china-ai), Financial Gurkha's running
// neck-to-neck comparison of American and Chinese AI companies. Every
// related report, primer and data piece on the track is listed here.
// Figures trace to the sources named on each row: Stanford HAI AI Index
// 2026 (Quid data, attributed as reported; chapter PDF not read directly),
// PitchBook-NVCA Venture Monitor Q3 2026, IT Juzi, QuestMobile, CNNIC,
// Rhodium Group via CNBC, SEC EDGAR filings and XBRL data re-pulled
// Dec 13, 2026, HKEX interim filings, and company announcements.
// Do not add a claim here that is not sourced. Estimates, commitments and
// run-rates are labeled as such. Research is prepared with AI assistance
// and verified against the cited sources before publication.

export const SECTION = {
  path: '/us-china-ai',
  title: 'US vs China AI',
  kicker: 'The neck-to-neck track',
  dek: "Financial Gurkha's running comparison of American and Chinese AI companies: who raises the equity, who has the users, who books the revenue, who builds the concrete. China wins users and tokens; America wins the money, by an order of magnitude. Every related report is published on this track and collected here, with sources and fences on every number.",
  updated: 'December 16, 2026',
  // Posts shown in the section, in reading order. Titles and summaries come from the posts.
  articles: [
    'us-china-ai-companies-neck-to-neck',
  ],
  // Related coverage already on the site.
  related: [
    'us-senate-chinese-car-ban-connected-vehicle-security-act',
    'who-controls-anthropic-share-classes-long-term-benefit-trust',
    'anthropic-lockup-calendar-who-owns-ant',
    'anthropic-revenue-growth-2023-2026-quarterly-annual',
    'anthropic-compute-deals-google-amazon-broadcom-nvidia-amd-microsoft',
  ],
} as const

export const shortAnswer = [
  'Private AI equity in 2025: United States $285.9 billion, China $12.4 billion — about 23 to 1 (Stanford AI Index 2026). The Chinese tally excludes state guidance funds, so it understates China; it does not close the gap.',
  'Users run the other way: Doubao counts about 419 million monthly users and China counts more than 700 million generative AI users (QuestMobile; CNNIC). The American labs monetize globally instead of publishing a home user count.',
  'Lab revenue run-rates: OpenAI plus Anthropic about $105 billion, seven major Chinese developers about $10.7 billion combined (Rhodium Group via CNBC). ARR is a run-rate, not audited revenue.',
  'Models and tokens are neck to neck: Chinese open-weight models top global token volume, priced at a fraction of American levels. China exports usage; America exports invoices.',
] as const

export const numbers = [
  { value: '23x', label: 'US private AI equity vs China in 2025: $285.9B against $12.4B', source: 'Stanford AI Index 2026' },
  { value: 'about $427B', label: 'US AI equity through Q3 2026: 82.7% of $515.8B of venture deal value', source: 'PitchBook-NVCA Venture Monitor' },
  { value: 'about $46B', label: 'China AI financing in H1 2026 alone, RMB 307.7B, broader count incl. state money', source: 'IT Juzi' },
  { value: '419M', label: 'Doubao monthly active users, Q3 2026; DeepSeek 123M and shrinking', source: 'QuestMobile estimates' },
  { value: 'about $105B', label: 'OpenAI plus Anthropic revenue run-rate, against about $10.7B for seven Chinese developers', source: 'Rhodium Group via CNBC' },
  { value: '$411.5B', label: 'US big-five hyperscaler cash capex in 2025; about $730B guided for 2026, mixed definitions', source: 'SEC filings; company guidance' },
  { value: '163x', label: 'DeepSeek valuation to ARR, against about 21x for Anthropic and 34x for OpenAI', source: 'Rhodium Group estimates' },
] as const

export const scoreboard = [
  { measure: 'Private AI equity, 2025', us: '$285.9B', china: '$12.4B', source: 'Stanford AI Index 2026' },
  { measure: 'Private AI equity, 2022-2025', us: '$529B', china: '$48.4B', source: 'Stanford AI Index 2026' },
  { measure: 'AI equity, 2026 to date', us: 'about $427B through Q3', china: 'about $46B in H1', source: 'PitchBook-NVCA; IT Juzi' },
  { measure: 'Largest single round, 2026', us: 'OpenAI, $122B committed', china: 'DeepSeek, about $15.8B reported', source: 'Company announcements; press reports' },
  { measure: 'Lab revenue run-rate', us: 'OpenAI + Anthropic, about $105B', china: 'Seven developers, about $10.7B', source: 'Rhodium Group via CNBC' },
  { measure: 'Biggest consumer app', us: 'Not disclosed comparably', china: 'Doubao, 419M monthly users', source: 'QuestMobile' },
  { measure: 'Hyperscaler capex, 2025', us: '$411.5B (big five)', china: 'about $84B AI data centers', source: 'SEC filings; industry estimates' },
  { measure: 'Capex guide, 2026', us: 'about $730B (big four)', china: 'about $134B estimated', source: 'Company guidance; estimates' },
  { measure: 'Largest AI IPO', us: 'Anthropic, about $81-93B plus $26B placement', china: 'Zhipu and MiniMax, about $1.2B combined', source: 'EDGAR prospectus; HKEX' },
] as const

export const watch = [
  'Connected Vehicle Security Act (H.R. 8730): Senate passed an amended bill December 16; watch for final House action, presidential action and publication of the final text.',
  'December 17, 2026, 9 a.m. Eastern: Senate Banking oversight hearing with Commerce Secretary Howard Lutnick, Hart 216; verify any further schedule changes on the official notice.',
  'Whether primary transaction records establish delivery, ultimate end use, authorization or an enforceable violation; whether Nvidia clarifies the separately reported shipment pause.',
  'DeepSeek STAR filing, reported target February 6, 2027 at a reported $250 billion valuation (Reuters). A reported plan, not a filing we have read.',
  'Moonshot Hong Kong IPO, reported $3-5 billion raise in early 2027 after a confidential filing.',
  'Anthropic lockup tranches: 303 million shares unlock December 15, 2026; 23 release dates run to November 2027.',
  'OpenAI next round and IPO path, and how much of the $122 billion committed capital actually funds.',
  'Chinese token pricing: whether price rises stick, which decides if usage becomes revenue.',
  'State guidance fund deployment in China, against the private tally that excludes it.',
] as const

export const faq = [
  { q: 'How much private equity have US AI startups raised versus Chinese AI startups?', a: 'Stanford HAI AI Index 2026 counts $285.9 billion into US AI companies in 2025 against $12.4 billion into Chinese AI companies, about 23 to 1. From 2022 to 2025: $529 billion against $48.4 billion. The Chinese figure excludes state guidance funds.' },
  { q: 'Who has more AI users, the US or China?', a: 'China, on published estimates: Doubao about 419 million monthly users, Qwen 158 million, DeepSeek 123 million (QuestMobile, Q3 2026), and more than 700 million generative AI users nationally (CNNIC). American labs do not publish comparable counts.' },
  { q: 'How does AI lab revenue compare?', a: 'Rhodium Group estimates OpenAI and Anthropic at about $105 billion of combined annualized recurring revenue against about $10.7 billion for seven major Chinese developers. ARR is a run-rate, not audited revenue.' },
  { q: 'Are Chinese AI companies cheaper than American ones?', a: 'No, on revenue multiples: DeepSeek about 163 times ARR and Moonshot about 50 times, against about 34 times for OpenAI and about 21 times for Anthropic (Rhodium estimates).' },
  { q: 'What is published on this track?', a: 'Every Financial Gurkha report comparing American and Chinese AI companies: financing, users, revenue, capex, listings and models, collected here with an updated scoreboard.' },
] as const

export const primarySources = [
  { label: 'GovInfo, H.R. 8730, House-passed connected-vehicle legislation, December 9 (not final Senate amendment)', href: 'https://www.govinfo.gov/content/pkg/BILLS-119hr8730eh/xhtml/BILLS-119hr8730eh.html' },
  { label: 'Strider Technologies original procurement study, December 15, 2026 (research assessment)', href: 'https://striderintel.com/wp-content/uploads/2026/12/Alice-Huang-Network-Report.pdf' },
  { label: 'Senate Banking Committee, December 17 export-controls hearing notice', href: 'https://www.banking.senate.gov/hearings/oversight-of-u-s-export-controls/' },
  { label: 'Stanford HAI, Inside the AI Index: 12 Takeaways from the 2026 Report, Apr 13, 2026', href: 'https://hai.stanford.edu/news/inside-the-ai-index-12-takeaways-from-the-2026-report' },
  { label: 'Anthropic final prospectus (Form 424B4), Nov 18, 2026 (SEC EDGAR)', href: 'https://www.sec.gov/Archives/edgar/data/2130357/000162828026074944/anthropicpbc-424b4.htm' },
  { label: 'SEC EDGAR full-text and XBRL filing data', href: 'https://www.sec.gov/edgar/search/' },
] as const

// AdSense ad-unit IDs for the section page. Leave empty until the unit exists:
// an empty ID renders no ad, no label and no space (components/DisplayAd.tsx).
export const AD_SLOTS = {
  afterAnswer: '9285292529', // ad-unit-inside-report // between "The short answer" and the scoreboard
  aboveQuestions: '', // right above "Questions"
} as const

export const newsUpdate = {
  date: 'December 16, 2026',
  title: 'Chinese military demand for Nvidia chips and the next export-controls hearing',
  description: "Military-linked procurement requests are a distinct measure from commercial AI adoption. Strider counted 304 Nvidia hardware requests (64 for already-restricted products); WSJ reports a separate CSET count of at least 79. Do not combine the datasets or infer completed deliveries.",
  href: '/news/2026-12-16-nvidia-china-military-procurement-lutnick-hearing',
  hearingHref: 'https://www.banking.senate.gov/hearings/oversight-of-u-s-export-controls/',
} as const
