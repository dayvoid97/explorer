/**
 * The stream shown on /live. To feature another event, change these fields;
 * set `videoId` to null when nothing is live (the page then shows the replay
 * note and the coverage links only).
 */
export const stream = {
  videoId: 'vesCKv5eKHs' as string | null,
  status: 'live' as 'live' | 'replay',
  kicker: 'Senate Banking Committee',
  title: 'Lutnick Testifies on U.S. Export Controls',
  when: 'Thursday, December 17, 2026, 9:00 a.m. Eastern · Hart Senate Office Building, room 216',
  dek: 'Commerce Secretary Howard Lutnick is the sole witness at the committee’s “Oversight of U.S. Export Controls” hearing, as senators from both parties ask how advanced Nvidia chips reached China.',
  credit: 'Associated Press',
  officialUrl: 'https://www.banking.senate.gov/hearings/oversight-of-u-s-export-controls/',
  context: [
    'The committee lists Lutnick as the only witness; the hearing is open and webcast on the committee’s site.',
    'It follows research published December 15 and 16 documenting Chinese military requests for Nvidia hardware. Requests are not proof of deliveries, and no regulator has found that Nvidia broke export law.',
    'Senators are expected to ask about Commerce Department oversight of chip exports and, from Democrats, about Cantor Fitzgerald, the firm Lutnick formerly ran. Those are questions, not findings.',
    'Lutnick has pointed to 2025 enforcement figures: 20 times more export-control penalties than the year before and 162 indictments, up from 112.',
  ],
  // From Lutnick's testimony: how the Bureau of Industry and Security is organized
  explainer: {
    title: 'How BIS polices chip exports, as Lutnick described it',
    intro:
      'Export controls are run by the Commerce Department’s Bureau of Industry and Security (BIS). In his testimony, Lutnick described the bureau as working through two wings:',
    wings: [
      {
        name: 'Export Administration',
        role: 'Writes and applies the rules',
        tools: [
          { name: 'Entity List', note: 'Companies and people who need a license before they can receive controlled U.S. items.' },
          { name: 'Know your customer (KYC)', note: 'Exporters must check who the real buyer is and what the goods will be used for.' },
          { name: '“Is-informed” letters', note: 'Notices telling a specific exporter that a specific shipment needs a license.' },
        ],
      },
      {
        name: 'Export Enforcement',
        role: 'Polices the rules',
        tools: [
          { name: 'Policing', note: 'Investigating diversion and violations of export rules.' },
          { name: 'Agents', note: 'Federal special agents who carry out investigations.' },
        ],
      },
    ],
    note: 'Structure as described by Lutnick in testimony on December 17, 2026. Tool descriptions are Financial Gurkha’s plain-English summaries.',
  },
  // Live notes from the testimony, newest topic last. Attributed; checked against the transcript later.
  notes: {
    title: 'From the testimony',
    caveat: 'Taken live while watching the hearing. Paraphrased and attributed, not verbatim; we will check them against the official transcript.',
    topics: [
      {
        name: 'Shared licenses',
        points: [
          'Commerce writes the license, then shares it with industry and with other agencies: War, Commerce, State and Energy, Lutnick said.',
          'The licenses are very narrow and apply only to e-commerce and social-media uses, Lutnick said.',
          'Lutnick said Nvidia CEO Jensen Huang was unhappy with them, saying $40 billion of sales were gone.',
          'Chinese companies have given no feedback on the licenses, Lutnick said.',
        ],
      },
    ],
  },
  coverage: [
    { href: '/news/2026-12-17-daily-brief-nasdaq-futures-chips-rally-lutnick', title: 'Daily Brief Dec 17: Chips rally as Lutnick testifies' },
    { href: '/news/2026-12-16-nvidia-china-military-procurement-lutnick-hearing', title: 'Chinese military sought Nvidia chips under export controls' },
    { href: '/blog/jensen-huang-senate-banking-hearing-transcript-december-3-2026', title: 'Jensen Huang’s December 3 Senate Banking hearing' },
    { href: '/nvidia-report', title: 'A Deeper Look Into Nvidia' },
  ],
}
