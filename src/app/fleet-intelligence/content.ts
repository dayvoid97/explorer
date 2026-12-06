// Content for the Fleet Intelligence special report (/fleet-intelligence).
// Every row traces to package.md in production/2026-12-06-nvidia-fleet-intelligence/.
// Do not add a claim here that is not sourced there. NVIDIA statements are
// attributed to NVIDIA; our own analysis is labeled as analysis.

export const SECTION = {
  path: '/fleet-intelligence',
  title: 'Fleet Intelligence',
  kicker: 'Special report',
  dek: "NVIDIA's chip-fleet software began as a data center monitoring tool. It is now an export-control requirement for non-US neoclouds, and Jensen Huang pointed to it in the Senate. This is what NVIDIA's own pages say it does, and what they leave unexplained.",
  updated: 'December 6, 2026',
  // Posts shown in the section, in reading order. Titles and summaries come from the posts.
  articles: [
    'nvidia-fleet-intelligence-chip-smuggling',
    'nvidia-fleet-intelligence-what-it-collects',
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
  { value: '100,000+', label: 'datacenter GPUs NVIDIA says Fleet Intelligence covers', source: 'NVIDIA press release, Nov 30, 2026' },
  { value: 'May 11, 2026', label: 'general availability, at no cost', source: 'NVIDIA Technical Blog' },
  { value: '2', label: 'GPU generations with integrity attestation: Blackwell and Vera Rubin', source: 'NVIDIA Technical Blog' },
  { value: '0', label: 'mentions of export controls, smuggling or location verification in the May launch blog', source: 'Our search of the full text' },
] as const

export const timeline = [
  { date: 'Dec 10, 2025', text: 'NVIDIA describes an opt-in, customer-installed GPU monitoring service and says its GPUs have no kill switches or backdoors. Reuters, citing anonymous sources, reports NVIDIA built location verification technology that would use signal delay.', href: 'https://blogs.nvidia.com/blog/optional-data-center-fleet-management-software/', who: 'NVIDIA blog; Reuters' },
  { date: 'Mar 10, 2026', text: 'NVIDIA introduces Fleet Intelligence on its developer forums as a free service to monitor the health and integrity of GPU fleets.', href: 'https://forums.developer.nvidia.com/t/welcome-to-nvidia-fleet-intelligence/363067', who: 'NVIDIA Developer Forums' },
  { date: 'May 11, 2026', text: 'NVIDIA says Fleet Intelligence is generally available. The open-source agent reports to a cloud service. Attestation runs on Blackwell and Vera Rubin.', href: 'https://developer.nvidia.com/blog/introducing-nvidia-fleet-intelligence-for-real-time-gpu-fleet-visibility-and-optimization/', who: 'NVIDIA Technical Blog' },
  { date: 'Nov 19, 2026', text: 'The Federal Register carries a Bureau of Industry and Security interim final rule on remote access to advanced chips.', href: 'https://www.federalregister.gov/documents/2026/11/19/2026-23529/addressing-remote-access-to-advanced-semiconductors', who: 'Federal Register' },
  { date: 'Nov 30, 2026', text: 'NVIDIA says it will require Fleet Intelligence for non-US neocloud providers, to verify identity and location for BIS audits.', href: 'https://nvidianews.nvidia.com/news/nvidia-announces-expanded-national-security-and-export-controls-compliance-programs', who: 'NVIDIA press release' },
  { date: 'Dec 3, 2026', text: 'Jensen Huang describes Fleet Intelligence to the Senate Banking Committee.', href: '/blog/jensen-huang-senate-banking-hearing-transcript-december-3-2026', who: 'Financial Gurkha hearing record' },
] as const

export const establishment = [
  { question: 'Is this chip genuine and unmodified?', answer: 'Attestation checked by NVIDIA’s service', status: 'Documented', note: 'Blackwell and Vera Rubin only' },
  { question: 'Which chip is it?', answer: 'Serial numbers and hardware IDs; inventory reports can be signed', status: 'Documented', note: '' },
  { question: 'Where is it?', answer: 'A claim to verify location, plus a location field', status: 'Claimed', note: 'Method not explained' },
  { question: 'Who is using it?', answer: 'Telemetry only; linking GPUs to scheduler jobs is opt-in', status: 'Not covered', note: 'The remote access rule is about this' },
  { question: 'What if it is never installed?', answer: 'Enrollment is optional in the software; the requirement is NVIDIA policy', status: 'Policy, not a lock', note: '' },
] as const

export const watch = [
  'Whether NVIDIA publishes how location is determined, with a precision figure.',
  'A deadline and consequences for neoclouds that do not comply.',
  'BIS guidance on how audits will use Fleet Intelligence records.',
  'Whether attestation or an equivalent comes to Hopper GPUs.',
  'Independent testing of the agent, which is possible because its code is public.',
] as const

export const faq = [
  { q: 'What is NVIDIA Fleet Intelligence?', a: 'A free, agent-based monitoring service for NVIDIA data center GPUs. A read-only agent on each server sends health, configuration and identity data to a cloud service NVIDIA runs. NVIDIA announced general availability on May 11, 2026.' },
  { q: 'Does Fleet Intelligence track the location of NVIDIA chips?', a: 'NVIDIA says it lets customers verify the identity and location of their products for BIS audits. Its documentation shows a location field for each machine but does not say how the value is determined.' },
  { q: 'Who has to use Fleet Intelligence?', a: 'On November 30, 2026, NVIDIA said it will require it for non-US neocloud providers. We did not find a deadline in the release.' },
  { q: 'Can Fleet Intelligence stop chip smuggling?', a: 'Not by itself. It can give auditors a record of which chips are where for operators who run it. Huang told the Senate Banking Committee that no company alone can stop smuggling.' },
] as const

export const primarySources = [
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
  afterAnswer: '', // between "The short answer" and "The reporting"
  aboveQuestions: '', // right above "Questions"
} as const
