// Content for The Cuba Primer (/cuba-report), Financial Gurkha's running guide
// to the US-Cuba confrontation for a financial readership. Sanctions rows trace
// to the executive orders and OFAC rules in the Federal Register, read directly;
// the economy to ECLAC's December 2026 Cuba note; court rows to the Supreme
// Court's opinions; Sherritt rows to its own releases; events to the newsrooms
// named on each row. Do not add a claim here that is not sourced. US and Cuban
// government claims are attributed to the government making them; our own
// analysis is labeled as analysis. Research is prepared with AI assistance.

export const SECTION = {
  path: '/cuba-report',
  title: 'The Cuba Primer',
  kicker: 'Special report',
  dek: "What investors need to know about the US and Cuba: the December 28 strike on Havana, the sanctions that now reach foreign companies, the state of the economy, and the listed companies with money at stake. Built from executive orders, court opinions, company filings and UN data.",
  updated: 'December 30, 2026',
  // Posts shown in the section, in reading order. Titles and summaries come from the posts.
  articles: [
    'us-cuba-asset-demands-ports-cupet-privatization',
    'cuba-sanctions-2026-embargo-secondary-sanctions-explained',
    'cuba-economy-2026-gdp-energy-tourism',
    'havana-docks-cruise-lines-helms-burton-cuba-claims',
    'sherritt-moa-cuba-nickel-cobalt-after-us-strike',
    'exxon-cuba-claim-cimex-helms-burton-collecting',
    'cuba-foreign-debt-paris-club-spain-crf-lawsuit',
    'cuba-remittances-2026-orbit-western-union-sanctions',
  ],
} as const

export const newsUpdate = {
  date: 'December 29, 2026',
  title: 'Security Council ends Cuba meeting without a vote as Havana cuts US ties',
  description:
    'President Trump says Secretary Rubio is delivering US terms to Havana, which denies any talks. Most Security Council speakers criticized the strike, and House Democrats plan a war powers vote next week.',
  href: '/news/2026-12-29-cuba-cuts-us-ties-security-council-war-powers',
} as const

export const newsLinks = [
  { label: 'Security Council ends Cuba meeting without a vote as Havana cuts US ties', date: 'December 29, 2026', href: '/news/2026-12-29-cuba-cuts-us-ties-security-council-war-powers' },
  { label: 'S&P 500 slips 0.2%, cruise stocks fall up to 3%, oil ends lower', date: 'December 29, 2026', href: '/news/2026-12-29-cuba-strike-markets-cruise-stocks-oil-close' },
  { label: 'US strikes Cuba: Havana shipyard hit, Nasdaq futures fall 1.1%', date: 'December 28, 2026', href: '/news/2026-12-28-us-strikes-cuba-havana-shipyard' },
] as const

export const shortAnswer = [
  'On December 28, 2026, US F-35 jets struck a naval shipyard in Havana. President Trump said it housed a drone and missile program that threatened the United States. Cuba denies having offensive weapons, and outside evidence is limited.',
  'Markets barely moved. The S&P 500 fell 0.2% and oil settled lower. Cuba is an oil importer, not an exporter, and had already stopped receiving crude.',
  'The larger financial change came on May 1, when Washington gained the power to sanction foreign companies and banks for dealing with Cuba’s state.',
  'Direct exposure among listed companies is narrow: a Canadian nickel miner, a Spanish hotel group that has left, and cruise lines facing a revived lawsuit.',
  'Washington says it is now giving Havana its terms, without saying what they are. USA Today reported that earlier talks were about control of Cuba’s ports, land and state oil company. Neither government has officially confirmed that.',
] as const

export const numbers = [
  { value: '-11.5%', label: 'estimated change in Cuba’s GDP in 2026, after a 3.8% fall in 2025', source: 'ECLAC, Dec 2026' },
  { value: 'Under 3%', label: 'share of fuel demand covered by 2026 inflows, private imports included', source: 'ECLAC, Dec 2026' },
  { value: '-67%', label: 'international visitors, January to November: 537,828', source: 'ONEI via EFE' },
  { value: '$440M', label: 'four awards of about $110M each against cruise lines, reversed on appeal and revived in May', source: 'US Supreme Court; our sum' },
  { value: '$1.85B', label: 'principal of 5,911 certified US claims against Cuba, before interest', source: 'US Justice Department' },
  { value: 'C$123.5M', label: 'Sherritt cash held in Cuba, out of C$167.0M in total', source: 'Sherritt Q3 2026 results' },
] as const

export const exposure = [
  { name: 'Sherritt International', link: 'Half of the Moa nickel and cobalt venture; a third of power producer Energas', status: 'Idle', note: 'No finished nickel or cobalt since June. Restart needs a US license and more than C$500M. Gillon Capital is in talks for up to 55%; nothing is signed.', href: '/blog/sherritt-moa-cuba-nickel-cobalt-after-us-strike' },
  { name: 'Carnival, Royal Caribbean, Norwegian', link: 'Lawsuit over use of Havana’s piers from 2016 to 2019', status: 'In court', note: 'About $110M each. The lawful-travel defense is undecided.', href: '/blog/havana-docks-cruise-lines-helms-burton-cuba-claims' },
  { name: 'Exxon Mobil', link: 'Claimant: refinery and fuel assets seized in 1960', status: 'Can sue', note: 'Won on immunity 6 to 3 on June 23. One defendant, CUPET, is also under US sanctions. Collecting is a separate problem.', href: '/blog/exxon-cuba-claim-cimex-helms-burton-collecting' },
  { name: 'Meliá Hotels International', link: 'Managed 34 Cuban hotels at the end of 2025', status: 'Left in July', note: '€79.8M loss tied to Cuba over nine months.', href: '/blog/cuba-sanctions-2026-embargo-secondary-sanctions-explained#5-who-has-already-left' },
  { name: 'American, Delta, Southwest', link: 'Scheduled flights to the island', status: 'Suspended', note: 'Most airspace reopened on December 29; eastern Cuba stayed closed. American canceled Cuba flights through January 1.', href: '/news/2026-12-29-cuba-strike-markets-cruise-stocks-oil-close' },
] as const

export const facts = [
  { claim: 'US jets struck a shipyard in Havana', standing: 'Confirmed', basis: 'Both governments, and reporters at the scene' },
  { claim: 'The site was damaged', standing: 'Confirmed', basis: 'Satellite pictures, and NBC News journalists at the site, who called it destroyed but still standing' },
  { claim: 'One person was injured', standing: 'Cuban government', basis: 'President Díaz-Canel' },
  { claim: 'Cuba was building attack drones and missiles there', standing: 'Disputed', basis: 'US claim, denied by Cuba. Analysts say the drones shown look small and short-range' },
  { claim: 'An attack on the US was imminent', standing: 'Not claimed', basis: 'Trump said intelligence did not indicate an imminent attack' },
  { claim: 'Washington and Havana are talking', standing: 'Disputed', basis: 'Trump says Secretary Rubio is in “hourly” contact. US media report a call with Raúl Castro’s grandson. Cuba says no talks took place' },
  { claim: 'More strikes are coming', standing: 'Unclear', basis: 'Officials told CBS News none were planned; Trump said “we may go all the way”' },
] as const

const FR = 'https://www.federalregister.gov/documents'

export const timeline = [
  { date: 'Jan 3, 2026', text: 'US forces seize Venezuelan President Nicolás Maduro. Venezuelan oil supply to Cuba stops that month.', href: 'https://www.securitycouncilreport.org/whatsinblue/2026/12/emergency-meeting-on-us-strikes-in-cuba.php', who: 'Security Council Report; ECLAC' },
  { date: 'Jan 29, 2026', text: 'Executive Order 14380 declares a national emergency over Cuba and threatens tariffs on countries that supply it with oil.', href: `${FR}/full_text/text/2026/02/03/2026-02250.txt`, who: 'Federal Register' },
  { date: 'Feb 20, 2026', text: 'The Supreme Court rules that the emergency powers law does not authorize tariffs. Executive Order 14389 ends the Cuba oil duties and keeps the emergency.', href: `${FR}/2026/02/25/2026-03832/ending-certain-tariff-actions`, who: 'Federal Register' },
  { date: 'May 1, 2026', text: 'Executive Order 14404 opens foreign companies and banks to sanctions for dealing with Cuba’s state or key sectors.', href: `${FR}/full_text/text/2026/05/07/2026-09173.txt`, who: 'Federal Register' },
  { date: 'May 7, 2026', text: 'Washington designates military conglomerate GAESA and Moa Nickel. Sherritt suspends its direct role in Cuba. Foreign firms get until June 5 to wind down dealings with GAESA.', href: 'https://ofac.treasury.gov/faqs/1254', who: 'US Treasury; Sherritt' },
  { date: 'May 21, 2026', text: 'The Supreme Court revives Havana Docks’ case against four cruise lines, 8 to 1.', href: 'https://www.supremecourt.gov/opinions/25pdf/24-983_c07d.pdf', who: 'US Supreme Court' },
  { date: 'Jun 11, 2026', text: 'The State Department sanctions CUPET, Cuba’s state oil and gas company.', href: 'https://www.cubatrade.org/blog/2026/6/12/ojgo6jctr6uvdhva6e69qddzu29bvx', who: 'State Department, via US-Cuba Trade and Economic Council' },
  { date: 'June 2026', text: 'Cuba’s National Assembly approves 176 economic measures, including more room for private business.', href: 'https://repositorio.cepal.org/server/api/core/bitstreams/0489fd7b-6ab9-4814-839c-3c8f4e02637b/content', who: 'ECLAC' },
  { date: 'Jun 23, 2026', text: 'The Supreme Court rules 6 to 3 that Cuban state companies cannot claim sovereign immunity in these suits.', href: 'https://www.supremecourt.gov/opinions/25pdf/24-699_f204.pdf', who: 'US Supreme Court' },
  { date: 'Jul 23, 2026', text: 'Treasury blocks Orbit, the company that processed Western Union transfers to Cuba.', href: '/blog/cuba-remittances-2026-orbit-western-union-sanctions', who: 'Financial Gurkha; ECLAC' },
  { date: 'Jul 31, 2026', text: 'A London court orders Banco Nacional de Cuba to pay the fund CRF I about £18.1 million, press reports say.', href: '/blog/cuba-foreign-debt-paris-club-spain-crf-lawsuit', who: 'Financial Gurkha; CiberCuba' },
  { date: 'Sep 30, 2026', text: 'Treasury tightens the embargo rules: no group people-to-people travel, no “U-turn” payments through US banks.', href: `${FR}/2026/09/30/2026-19973/cuban-assets-control-regulations`, who: 'Federal Register' },
  { date: 'Nov 5, 2026', text: 'Treasury adds electronics, manufacturing, marine and technology to the sectors exposed to sanctions.', href: `${FR}/2026/12/04/2026-24611/publication-of-a-cuba-related-determination`, who: 'Federal Register' },
  { date: 'Dec 14, 2026', text: 'USA Today reports that Washington pressed Cuba to give up control of major state industries in talks that stalled in May. The White House did not respond to the paper.', href: '/blog/us-cuba-asset-demands-ports-cupet-privatization', who: 'Financial Gurkha; USA Today' },
  { date: 'Dec 16, 2026', text: 'The UN’s regional commission estimates Cuba’s economy shrank 11.5% in 2026 and projects a 5.2% fall in 2027.', href: '/blog/cuba-economy-2026-gdp-energy-tourism', who: 'Financial Gurkha; ECLAC' },
  { date: 'Dec 28, 2026', text: 'US F-35s strike a naval shipyard in Havana. Cuba reports one injury and cuts diplomatic relations.', href: '/news/2026-12-28-us-strikes-cuba-havana-shipyard', who: 'Financial Gurkha; Reuters; AP; NBC News' },
  { date: 'Dec 29, 2026', text: 'The UN Security Council meets for more than three hours and takes no action. Trump says Rubio is delivering “our terms.” The US reopens most of Cuban airspace to its airlines.', href: '/news/2026-12-29-cuba-cuts-us-ties-security-council-war-powers', who: 'Financial Gurkha; NPR; CBC; CBS News' },
] as const

export const watch = [
  'Washington’s terms, and whether Havana confirms any talks. Trump said US patience is “not unlimited.”',
  'December 30: the 48-hour war powers report to Congress falls due, and the US flight ban over eastern Cuba is set to lapse at 2 p.m. Eastern.',
  'January 2, 2027: the date American Airlines expects to resume Cuba flights.',
  'January 3: the new Congress is sworn in, with Democrats leading both chambers. A House war powers resolution is planned for the following days.',
  'January 5: a classified Senate Intelligence session on the strike, as planned.',
  'New Treasury licenses. They are the fastest way policy could ease, in our reading.',
  'First quarter of 2027: Sherritt’s hoped-for emergency license to restart Moa. It expects its current cash to last until March.',
  'The lower courts’ ruling on whether the cruise lines’ trips counted as lawful travel.',
  'Fuel deliveries. Cuba has not imported crude since March, according to Kpler data reported by Reuters.',
] as const

export const faq = [
  { q: 'Why did the US strike Cuba in December 2026?', a: 'President Trump said the strike destroyed a drone and missile program in Havana that threatened the United States. Cuba denies having offensive weapons. The administration has published little evidence, and Trump said intelligence did not indicate an imminent attack.' },
  { q: 'What does the US want from Cuba?', a: 'Washington has not published its terms. Secretary Rubio says Cubans should be able to choose their leaders. USA Today reported that US officials earlier pressed Havana to give up control of major state industries, which neither government has officially confirmed.' },
  { q: 'How did markets react to the US strike on Cuba?', a: 'Mildly. On December 28 the S&P 500 fell 0.2% and Brent crude settled 0.7% lower at $90.15. Cruise lines fell between 1.9% and 3%.' },
  { q: 'Which public companies are exposed to Cuba?', a: 'The clearest cases are Sherritt International, whose nickel venture is idle, and Carnival, Royal Caribbean and Norwegian, which face a lawsuit over Havana’s piers. Meliá left Cuba in July. Exxon Mobil is a claimant, not an operator.' },
  { q: 'What are US secondary sanctions on Cuba?', a: 'Penalties on foreign companies and banks for dealing with Cuba’s government or named sectors, even with no US link. Executive Order 14404 created them on May 1, 2026.' },
  { q: 'Is it legal to send money to Cuba?', a: 'In most cases, yes. US rules authorize family and donative remittances, but not through companies on the Cuba Restricted List. Western Union suspended its US service in February 2025.' },
  { q: 'How much foreign debt does Cuba have?', a: 'The total is uncertain. One estimate put external public debt at $34.8 billion in 2024. Cuba last reported about $20 billion, for 2020.' },
  { q: 'Does Cuba produce or export oil?', a: 'It is a net importer. It bought about 35,000 barrels a day of crude in 2025 and has imported none since March 2026, Reuters reported, citing Kpler.' },
  { q: 'Did Congress approve the strike on Cuba?', a: 'No. Under the War Powers Resolution the president must report within 48 hours and end hostilities within 60 days unless Congress approves, with a possible 30-day extension.' },
] as const

export const primarySources = [
  { label: 'Executive Order 14404, secondary sanctions, May 1, 2026 (Federal Register)', href: `${FR}/full_text/text/2026/05/07/2026-09173.txt` },
  { label: 'Executive Order 14380, national emergency, January 29, 2026 (Federal Register)', href: `${FR}/full_text/text/2026/02/03/2026-02250.txt` },
  { label: 'Executive Order 14389, ending certain tariffs, February 20, 2026 (Federal Register)', href: `${FR}/2026/02/25/2026-03832/ending-certain-tariff-actions` },
  { label: 'OFAC alert, Expanded Sanctions Against Cuba, September 29, 2026', href: 'https://ofac.treasury.gov/media/937026/download' },
  { label: 'Havana Docks Corp. v. Royal Caribbean Cruises, May 21, 2026 (US Supreme Court)', href: 'https://www.supremecourt.gov/opinions/25pdf/24-983_c07d.pdf' },
  { label: 'Exxon Mobil Corp. v. Corporación CIMEX, June 23, 2026 (US Supreme Court)', href: 'https://www.supremecourt.gov/opinions/25pdf/24-699_f204.pdf' },
  { label: 'AFD (French development agency), study of Cuba’s economy and debt, July 2025', href: 'https://www.afd.fr/sites/default/files/2025-07/maquette-2025-macrodev-ndeg65-uk-bat-web.pdf' },
  { label: 'Certified claims against Cuba (US Justice Department)', href: 'https://www.justice.gov/fcsc/claims-against-cuba' },
  { label: 'ECLAC, Preliminary Overview 2026: Cuba note, in Spanish', href: 'https://repositorio.cepal.org/server/api/core/bitstreams/0489fd7b-6ab9-4814-839c-3c8f4e02637b/content' },
  { label: 'Sherritt International, third-quarter 2026 results', href: 'https://sherritt.com/wp-content/uploads/2026/11/2026.11.13-Sherritt-Q3-2026-Results-VF.pdf' },
  { label: 'US Geological Survey, Mineral Commodity Summaries 2026: Cobalt', href: 'https://pubs.usgs.gov/periodicals/mcs2026/mcs2026-cobalt.pdf' },
] as const

// AdSense ad-unit IDs for the page. An empty ID renders nothing (components/DisplayAd.tsx).
export const AD_SLOTS = {
  afterAnswer: '9285292529', // ad-unit-inside-report
  aboveQuestions: '',
} as const
