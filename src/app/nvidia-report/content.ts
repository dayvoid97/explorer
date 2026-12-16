// Content for A Deeper Look Into Nvidia (/nvidia-report), the NVIDIA
// content hub. Fleet Intelligence rows trace to package.md in
// production/2026-12-06-nvidia-fleet-intelligence/; litigation and filing
// rows trace to NVIDIA's Form 10-Q filed Dec 9, 2026 (EDGAR accession
// 0001045810-26-000101), read directly. Do not add a claim here that is
// not sourced. NVIDIA statements are attributed to NVIDIA; allegations are
// labeled as allegations; our own analysis is labeled as analysis.
// Research for this report is prepared with AI assistance and verified
// against the primary filings before publication.

export const SECTION = {
  path: '/nvidia-report',
  title: 'A Deeper Look Into Nvidia',
  kicker: 'Special report',
  dek: "Financial Gurkha's running deep-dive on NVIDIA: the litigation docket, the financing commitments behind the AI buildout, and the Fleet Intelligence software NVIDIA will require of non-US neoclouds. Every report is built from primary filings and NVIDIA's own pages, with research prepared with AI assistance and verified before publication.",
  updated: 'December 16, 2026',
  // Posts shown in the section, in reading order. Titles and summaries come from the posts.
  articles: [
    'nvidia-litigation-map',
    'nvidia-guarantee-mountain',
    'nvidia-fleet-intelligence-chip-smuggling',
    'nvidia-fleet-intelligence-what-it-collects',
    'nvidia-half-market-value-since-october',
  ],
  // Related coverage already on the site.
  related: [
    'jensen-huang-senate-banking-hearing-transcript-december-3-2026',
    'nvidia-investigation-what-each-party-said',
  ],
} as const

export const shortAnswer = [
  'Fleet Intelligence is free software that reports the health, configuration and identity of NVIDIA data center GPUs to a cloud service NVIDIA runs.',
  'On November 30, 2026, NVIDIA said it will require it of non-US neocloud providers so customers can verify the identity and location of their products for export audits.',
  'NVIDIA documents the identity side. It does not explain how location is established.',
  'Our assessment: it can narrow the smuggling gap for the operators required to run it. It is not a lock, and four conditions decide how much it adds.',
] as const

export const numbers = [
  { value: '$518B', label: 'future commitments at Oct 25, 2026, plus $118B of maximum guarantee exposure including $105B behind the Ohio campus leased to OpenAI', source: 'NVIDIA Form 10-Q, Dec 9, 2026' },
  { value: '8', label: 'lawsuits filed Nov 9 to Dec 8, 2026 over Megaspeed and Huang relationships, disclosed in the delayed 10-Q', source: 'NVIDIA Form 10-Q, Dec 9, 2026' },
  { value: '$107M', label: 'only litigation accrual in the filing, for the settling 2018 crypto-era class action', source: 'NVIDIA Form 10-Q, Dec 9, 2026' },
  { value: '100,000+', label: 'datacenter GPUs NVIDIA says Fleet Intelligence covers', source: 'NVIDIA press release, Nov 30, 2026' },
  { value: 'May 11, 2026', label: 'general availability, at no cost', source: 'NVIDIA Technical Blog' },
  { value: '2', label: 'GPU generations with integrity attestation: Blackwell and Vera Rubin', source: 'NVIDIA Technical Blog' },
  { value: '364 days', label: 'payment window FT reports Nvidia gave Amazon for tens of billions in GPUs; Meta 90 days; receivables $38.5B to $81.0B Jan-Oct, DSO 51 to 64 days', source: 'FT via Reuters Dec 15, 2026; NVIDIA 10-Q' },
  { value: '0', label: 'mentions of export controls, smuggling or location verification in the May launch blog', source: 'Our search of the full text' },
] as const

export const timeline = [
  { date: 'Dec 16, 2026 (procurement)', text: 'WSJ and Washington Post report Chinese military procurement requests; Strider counted 304 requests, including 64 for already-restricted Nvidia hardware. Neither count proves deliveries or violations.', href: '/news/2026-12-16-nvidia-china-military-procurement-lutnick-hearing', who: 'Financial Gurkha; Strider; WSJ; Washington Post; CBS' },
  { date: 'Dec 10, 2025', text: 'NVIDIA describes an opt-in, customer-installed GPU monitoring service and says its GPUs have no kill switches or backdoors. Reuters, citing anonymous sources, reports NVIDIA built location verification technology that would use signal delay.', href: 'https://blogs.nvidia.com/blog/optional-data-center-fleet-management-software/', who: 'NVIDIA blog; Reuters' },
  { date: 'Mar 10, 2026', text: 'NVIDIA introduces Fleet Intelligence on its developer forums as a free service to monitor the health and integrity of GPU fleets.', href: 'https://forums.developer.nvidia.com/t/welcome-to-nvidia-fleet-intelligence/363067', who: 'NVIDIA Developer Forums' },
  { date: 'May 11, 2026', text: 'NVIDIA says Fleet Intelligence is generally available. The open-source agent reports to a cloud service. Attestation runs on Blackwell and Vera Rubin.', href: 'https://developer.nvidia.com/blog/introducing-nvidia-fleet-intelligence-for-real-time-gpu-fleet-visibility-and-optimization/', who: 'NVIDIA Technical Blog' },
  { date: 'Nov 19, 2026', text: 'The Federal Register carries a Bureau of Industry and Security interim final rule on remote access to advanced chips.', href: 'https://www.federalregister.gov/documents/2026/11/19/2026-23529/addressing-remote-access-to-advanced-semiconductors', who: 'Federal Register' },
  { date: 'Nov 30, 2026', text: 'NVIDIA says it will require Fleet Intelligence for non-US neocloud providers, to verify identity and location for BIS audits.', href: 'https://nvidianews.nvidia.com/news/nvidia-announces-expanded-national-security-and-export-controls-compliance-programs', who: 'NVIDIA press release' },
  { date: 'Dec 3, 2026', text: 'Jensen Huang describes Fleet Intelligence to the Senate Banking Committee.', href: '/blog/jensen-huang-senate-banking-hearing-transcript-december-3-2026', who: 'Financial Gurkha hearing record' },
  { date: 'Nov 9 to Dec 8, 2026', text: 'Eight lawsuits are filed over Megaspeed and Huang relationships: three securities class actions and five derivative suits, including one attacking the June 2026 bond-offering documents and one attacking the reinstatement itself.', href: '/blog/nvidia-litigation-map', who: 'NVIDIA Form 10-Q contingencies note' },
  { date: 'Dec 9, 2026', text: 'NVIDIA files its delayed 10-Q: disclosure controls not effective, material weaknesses disclosed, prior internal-controls conclusions and the PwC report no longer to be relied upon. SEC, Justice, Commerce and state investigations confirmed.', href: 'https://www.sec.gov/Archives/edgar/data/1045810/000104581026000101/nvda-20261025.htm', who: 'SEC EDGAR' },
  { date: 'Dec 10, 2026', text: 'Huang tells the House Intelligence Committee NVIDIA will supply complete systems to regional cloud providers and retain ownership for their entire useful life, starting immediately with Vera Rubin: a cloud provider cannot resell systems it does not own.', href: '/blog/nvidia-guarantee-mountain', who: 'Huang prepared remarks via WSJ and Reuters' },
  { date: 'Dec 15, 2026', text: 'Bloomberg reports a Shanghai firm half-owned by Alibaba partner Jiang Jiangwei rented Hopper-chip servers from companies linked to indicted executive Sam Shao; Alibaba not accused of wrongdoing.', href: '/news/2026-12-15-alibaba-executive-firm-client-alleged-nvidia-smuggler', who: 'Bloomberg; DOJ indictment Dec 8' },
  { date: 'Dec 15, 2026', text: 'Reuters reports Nvidia suspended shipments to China of four export-compliant AI chips and cancelled planned December RTX Pro 5500 shipments; reason and duration unknown; NVDA closed down about 3.6% at $119.22.', href: '/news/2026-12-15-nvidia-halts-china-ai-chip-shipments-rtx-pro-5500', who: 'Reuters' },
  { date: 'Dec 16, 2026', text: 'Financial Gurkha report: Nvidia closed Dec 15 at $119.22, down 50.2% from its Oct 6 record close of $239.24, about $2.88 trillion of market value erased in 49 sessions; trailing P/E about 13x against a 5-year median about 54.5x. Scenarios are arithmetic, not investment advice.', href: '/blog/nvidia-half-market-value-since-october', who: 'Financial Gurkha; NVIDIA Q3 FY27 release; Reuters' },
  { date: 'Dec 15, 2026', text: 'FT reports Nvidia gave Amazon 364 days to pay for advanced GPUs and Meta 90 days; companies did not comment; Reuters could not verify.', href: '/news/2026-12-15-nvidia-amazon-364-days-pay-ai-chips', who: 'FT via Reuters' },
] as const

export const establishment = [
  { question: 'Is this chip genuine and unmodified?', answer: 'Attestation checked by NVIDIA’s service', status: 'Documented', note: 'Blackwell and Vera Rubin only' },
  { question: 'Which chip is it?', answer: 'Serial numbers and hardware IDs; inventory reports can be signed', status: 'Documented', note: '' },
  { question: 'Where is it?', answer: 'A claim to verify location, plus a location field', status: 'Claimed', note: 'Method not explained' },
  { question: 'Who is using it?', answer: 'Telemetry only; linking GPUs to scheduler jobs is opt-in', status: 'Not covered', note: 'The remote access rule is about this' },
  { question: 'What if it is never installed?', answer: 'Enrollment is optional in the software; the requirement is NVIDIA policy', status: 'Policy, not a lock', note: '' },
] as const

export const watch = [
  'December 17, 2026, 9 a.m. Eastern: Senate Banking oversight hearing with Commerce Secretary Howard Lutnick, Hart 216; verify any further schedule changes on the official notice.',
  'Whether primary transaction records establish delivery, ultimate end use, authorization or an enforceable violation; whether Nvidia clarifies the separately reported shipment pause.',
  'January 8, 2027: the lead-plaintiff deadline in the securities class actions.',
  'Whether the Taiwan deliveries review ends in a self-report to export authorities, and at what price.',
  'Who NVIDIA appoints as chief compliance officer, and whether the material weaknesses get remediated on any stated timetable.',
  'Whether NVIDIA publishes how location is determined, with a precision figure.',
  'A deadline and consequences for neoclouds that do not comply.',
  'BIS guidance on how audits will use Fleet Intelligence records.',
  'Whether attestation or an equivalent comes to Hopper GPUs.',
  'Independent testing of the agent, which is possible because its code is public.',
  'Whether prosecutors tie the Chengxin server rentals to the charged Shao scheme.',
  'Days sales outstanding next filing: does 64 days keep rising?',
] as const

export const faq = [
  { q: 'What is NVIDIA Fleet Intelligence?', a: 'A free, agent-based monitoring service for NVIDIA data center GPUs. A read-only agent on each server sends health, configuration and identity data to a cloud service NVIDIA runs. NVIDIA announced general availability on May 11, 2026.' },
  { q: 'Does Fleet Intelligence track the location of NVIDIA chips?', a: 'NVIDIA says it lets customers verify the identity and location of their products for BIS audits. Its documentation shows a location field for each machine but does not say how the value is determined.' },
  { q: 'Who has to use Fleet Intelligence?', a: 'On November 30, 2026, NVIDIA said it will require it for non-US neocloud providers. We did not find a deadline in the release.' },
  { q: 'Can Fleet Intelligence stop chip smuggling?', a: 'Not by itself. It can give auditors a record of which chips are where for operators who run it. Huang told the Senate Banking Committee that no company alone can stop smuggling.' },
] as const

export const primarySources = [
  { label: 'Strider Technologies original procurement study, December 15, 2026 (research assessment)', href: 'https://striderintel.com/wp-content/uploads/2026/12/Alice-Huang-Network-Report.pdf' },
  { label: 'Senate Banking Committee, December 17 export-controls hearing notice', href: 'https://www.banking.senate.gov/hearings/oversight-of-u-s-export-controls/' },
  { label: 'NVIDIA Form 10-Q for the quarter ended Oct 25, 2026, filed Dec 9, 2026 (SEC EDGAR)', href: 'https://www.sec.gov/Archives/edgar/data/1045810/000104581026000101/nvda-20261025.htm' },
  { label: 'NVIDIA Form 8-K (Item 5.02), Dec 9, 2026 (SEC EDGAR)', href: 'https://www.sec.gov/Archives/edgar/data/1045810/000104581026000100/0001045810-26-000100-index.htm' },
  { label: 'NVIDIA press release, Nov 30, 2026', href: 'https://nvidianews.nvidia.com/news/nvidia-announces-expanded-national-security-and-export-controls-compliance-programs' },
  { label: 'NVIDIA Technical Blog, May 11, 2026', href: 'https://developer.nvidia.com/blog/introducing-nvidia-fleet-intelligence-for-real-time-gpu-fleet-visibility-and-optimization/' },
  { label: 'NVIDIA Blog, Dec 10, 2025', href: 'https://blogs.nvidia.com/blog/optional-data-center-fleet-management-software/' },
  { label: 'NVIDIA Developer Forums, Mar 10, 2026', href: 'https://forums.developer.nvidia.com/t/welcome-to-nvidia-fleet-intelligence/363067' },
  { label: 'Fleet Intelligence documentation', href: 'https://docs.nvidia.com/fleet-intel/user-guide/overview/' },
  { label: 'Fleet Intelligence agent (GitHub)', href: 'https://github.com/NVIDIA/Fleet-Intelligence-Agent' },
  { label: 'Federal Register, remote access rule, 2026-23529', href: 'https://www.federalregister.gov/documents/2026/11/19/2026-23529/addressing-remote-access-to-advanced-semiconductors' },
] as const

// AdSense ad-unit IDs for the section page. Leave empty until the unit exists:
// an empty ID renders no ad, no label and no space (components/DisplayAd.tsx).
export const AD_SLOTS = {
  afterAnswer: '9285292529', // ad-unit-inside-report // between "The short answer" and "The reporting"
  aboveQuestions: '', // right above "Questions"
} as const

export const newsUpdate = {
  date: 'December 16, 2026',
  title: 'Chinese military demand for Nvidia chips and the next export-controls hearing',
  description: "Strider's study identifies 304 requests for Nvidia hardware, 64 for products already restricted. The counts show demand, not completed deliveries or a finding against Nvidia. Reuters separately reports a shipment pause.",
  href: '/news/2026-12-16-nvidia-china-military-procurement-lutnick-hearing',
  hearingHref: 'https://www.banking.senate.gov/hearings/oversight-of-u-s-export-controls/',
} as const
