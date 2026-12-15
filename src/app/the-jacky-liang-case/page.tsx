import type { Metadata } from 'next'
import { reviewed, sources, timeline, upcoming, cases, voices } from './content'

export const metadata: Metadata = {
 title: 'The Jacky Liang Case',
 description: 'A developing record of the Brooklyn court proceedings, public response and outstanding questions following the death of Jacky Liang.',
 robots: { index: false, follow: false },
 alternates: { canonical: 'https://financialgurkha.com/the-jacky-liang-case' },
}
const sections = [['next','What comes next'],['timeline','Timeline'],['courts','Court tracker'],['voices','Public statements'],['backdrop','New York backdrop'],['sources','Sources and corrections']] as const
function SourceLink({id}:{id:keyof typeof sources}) {
 return <a className="text-sm underline underline-offset-4" href={sources[id].url}>{sources[id].name}</a>
}
export default function JackyLiangCase() {
 return <article className="bg-white text-neutral-950 dark:bg-neutral-950 dark:text-white mx-auto max-w-5xl px-4 sm:px-6 py-10 space-y-12">
 <header className="space-y-5 border-b border-current/20 pb-8">
 <p className="font-mono text-xs uppercase tracking-widest">Financial Gurkha / New York / Special coverage</p>
 <h1 className="text-5xl sm:text-7xl font-bold leading-none" style={{fontFamily:"'Freight Big Pro', Georgia, serif"}}>The Jacky Liang Case</h1>
 <p className="text-xl">Court proceedings, public response and what comes next.</p>
 <p>Jie Cai “Jacky” Liang, a 42-year-old chef and father, died on December 4 following injuries sustained in Brooklyn on November 25. Three minors face separate legal proceedings. <SourceLink id="ap"/></p>
 <p className="text-sm font-mono">Reporting reviewed: <time dateTime={reviewed}>{reviewed}</time></p>
 <p className="border border-current/30 p-4 text-sm">Editorial draft — pending approval. Charges are allegations. All defendants are presumed innocent unless proven guilty or found responsible in the applicable court. Dates are reported schedules and may change.</p>
 <nav aria-label="Case sections" className="flex flex-wrap gap-5 text-sm">{sections.map(([id,label])=><a key={id} href={'#'+id} className="underline underline-offset-4">{label}</a>)}</nav>
 </header>
 <section id="next" className="scroll-mt-32 space-y-4">
 <h2 className="text-3xl font-bold">What comes next</h2>
 <p>No trial date has been established in the reporting reviewed. These are reported upcoming events, not trial dates.</p>
 <div className="border border-current/25 p-5 space-y-4">
 <h3 className="text-xl font-bold">Attending the proceedings</h3>
 <div className="space-y-2">
 <h4 className="font-semibold">Thursday, December 17, 2026 — Kings County Family Court</h4>
 <p>330 Jay Street, Brooklyn, NY 11201. The girl's attorney reportedly gave noon EST as her hearing time; the younger boy's separate hearing time and courtroom are not verified. Confirm both schedules with the clerk before traveling.</p>
 <p>Public and press access is generally permitted under 22 NYCRR § 205.4, subject to judicial restrictions. Admission to these particular hearings has not been confirmed. Juvenile records are subject to separate confidentiality rules.</p>
 <p><a href="tel:3474019610" className="underline">Clerk: 347-401-9610</a> · <a className="underline" href="https://www.nycourts.gov/courts/2nd-judicial-district/kings-county-family-court">Official courthouse information</a> · <a className="underline" href="https://www.nycourts.gov/rules/part-205-uniform-rules-family-court">Family Court access rules</a></p>
 </div>
 <div className="border-t border-current/20 pt-4 space-y-2">
 <h4 className="font-semibold">Monday, February 8, 2027 — Kings County Supreme Court, Criminal Term</h4>
 <p>320 Jay Street, Brooklyn, NY 11201. Youth Part appearance; time and courtroom not verified. Criminal proceedings are generally open, subject to applicable youth privacy protections and court orders. Admission to this appearance has not been confirmed.</p>
 <p><a href="tel:3472961076" className="underline">Court information: 347-296-1076</a> · <a className="underline" href="https://www.nycourts.gov/courts/2nd-judicial-district/kings-county-supreme-court-criminal-term">Official courthouse information</a></p>
 </div>
 <p className="text-sm">Schedule reporting: <SourceLink id="abc"/> · <SourceLink id="nbc"/>. Noon is a reported time, not a court-calendar confirmation; the underlying attorney statement needs a direct source link before editorial release. Expect security screening; ask court staff about note-taking, photography, recording and any access restrictions. Do not assume permission to record or photograph minors.</p>
 <p className="font-mono text-xs">Status as of December 15, 2026 · Clerk confirmation pending</p>
 </div>
 <div className="grid gap-4 md:grid-cols-3">{upcoming.map(e=><div key={e.date} className="border border-current/25 p-5 space-y-3"><time className="font-mono text-sm" dateTime={e.date}>{e.date}</time><h3 className="font-bold text-xl">{e.title}</h3><p>{e.detail}</p><SourceLink id={e.source}/></div>)}</div>
 </section>
 <section id="timeline" className="scroll-mt-32 space-y-4"><h2 className="text-3xl font-bold">Chronology</h2>{timeline.map(e=><div key={e.title} className="border-t border-current/20 py-4 space-y-2"><time dateTime={e.date} className="font-mono text-sm">{e.date}</time><h3 className="text-xl font-semibold">{e.title}</h3><p>{e.detail}</p><SourceLink id={e.source}/></div>)}</section>
 <section id="courts" className="scroll-mt-32 space-y-4"><h2 className="text-3xl font-bold">Court tracker</h2><p>Separate proceedings must not be conflated. A jurisdiction decision is not a verdict.</p>{cases.map(c=><div key={c.title} className="border border-current/25 p-5 space-y-3"><h3 className="text-xl font-bold">{c.title}</h3><p className="font-mono text-sm">{c.court}</p><p><strong>Charges:</strong> {c.charges}</p><p><strong>Status:</strong> {c.status}</p><SourceLink id={c.source}/></div>)}</section>
 <section id="voices" className="scroll-mt-32 space-y-4"><h2 className="text-3xl font-bold">Public statements and legal positions</h2>{voices.map(v=><div key={v.title} className="border-t border-current/20 py-4 space-y-2"><h3 className="text-xl font-semibold">{v.title}</h3><p>{v.detail}</p><SourceLink id={v.source}/></div>)}</section>
 <section id="backdrop" className="scroll-mt-32 space-y-4"><h2 className="text-3xl font-bold">The New York backdrop</h2><p>The case has prompted demonstrations and debate over transit safety, anti-Asian violence and juvenile accountability. No hate-crime charge was reported in the sources reviewed. Motive is not established by public reaction. <SourceLink id="wp"/></p><p>Future reporting will distinguish proposed reforms from enacted law, compare transit safety data over consistent periods, and seek perspectives from affected communities, legal experts and public officials. We will not infer citywide opinion from individual protests or assign collective responsibility.</p><figure className="space-y-2"><img src="/wall-street/the-turnstiles.jpg" alt="Contextual photograph of New York transit turnstiles" className="w-full max-h-96 object-contain grayscale"/><figcaption className="text-sm">Contextual photograph from the Financial Gurkha Wall Street archive; not an image of the incident. Image selection pending visual editorial review.</figcaption></figure></section>
 <section id="sources" className="scroll-mt-32 space-y-4"><h2 className="text-3xl font-bold">Sources and corrections</h2><p>Initial reporting is based on linked news accounts. The complete indictment, court transcripts and sealed juvenile records have not been independently obtained. Reported schedules require confirmation before publication.</p><ul className="list-disc pl-5 space-y-2">{Object.keys(sources).map(id=><li key={id}><SourceLink id={id as keyof typeof sources}/></li>)}</ul><h3 className="text-xl font-bold">Corrections log</h3><p>December 15, 2026 — initial editorial draft. Material corrections will be dated and explained here.</p><p className="text-sm">AI-assisted drafting; editorial review pending.</p></section>
 </article>
}
