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
 <div className="grid gap-4 md:grid-cols-3">{upcoming.map(e=><div key={e.date} className="border border-current/25 p-5 space-y-3"><time className="font-mono text-sm" dateTime={e.date}>{e.date}</time><h3 className="font-bold text-xl">{e.title}</h3><p>{e.detail}</p><SourceLink id={e.source}/></div>)}</div>
 </section>
 <section id="timeline" className="scroll-mt-32 space-y-4"><h2 className="text-3xl font-bold">Chronology</h2>{timeline.map(e=><div key={e.title} className="border-t border-current/20 py-4 space-y-2"><time dateTime={e.date} className="font-mono text-sm">{e.date}</time><h3 className="text-xl font-semibold">{e.title}</h3><p>{e.detail}</p><SourceLink id={e.source}/></div>)}</section>
 <section id="courts" className="scroll-mt-32 space-y-4"><h2 className="text-3xl font-bold">Court tracker</h2><p>Separate proceedings must not be conflated. A jurisdiction decision is not a verdict.</p>{cases.map(c=><div key={c.title} className="border border-current/25 p-5 space-y-3"><h3 className="text-xl font-bold">{c.title}</h3><p className="font-mono text-sm">{c.court}</p><p><strong>Charges:</strong> {c.charges}</p><p><strong>Status:</strong> {c.status}</p><SourceLink id={c.source}/></div>)}</section>
 <section id="voices" className="scroll-mt-32 space-y-4"><h2 className="text-3xl font-bold">Public statements and legal positions</h2>{voices.map(v=><div key={v.title} className="border-t border-current/20 py-4 space-y-2"><h3 className="text-xl font-semibold">{v.title}</h3><p>{v.detail}</p><SourceLink id={v.source}/></div>)}</section>
 <section id="backdrop" className="scroll-mt-32 space-y-4"><h2 className="text-3xl font-bold">The New York backdrop</h2><p>The case has prompted demonstrations and debate over transit safety, anti-Asian violence and juvenile accountability. No hate-crime charge was reported in the sources reviewed. Motive is not established by public reaction. <SourceLink id="wp"/></p><p>Future reporting will distinguish proposed reforms from enacted law, compare transit safety data over consistent periods, and seek perspectives from affected communities, legal experts and public officials. We will not infer citywide opinion from individual protests or assign collective responsibility.</p><figure className="space-y-2"><img src="/wall-street/the-turnstiles.jpg" alt="Contextual photograph of New York transit turnstiles" className="w-full max-h-96 object-contain grayscale"/><figcaption className="text-sm">Contextual photograph from the Financial Gurkha Wall Street archive; not an image of the incident. Image selection pending visual editorial review.</figcaption></figure></section>
 <section id="sources" className="scroll-mt-32 space-y-4"><h2 className="text-3xl font-bold">Sources and corrections</h2><p>Initial reporting is based on linked news accounts. The complete indictment, court transcripts and sealed juvenile records have not been independently obtained. Reported schedules require confirmation before publication.</p><ul className="list-disc pl-5 space-y-2">{Object.keys(sources).map(id=><li key={id}><SourceLink id={id as keyof typeof sources}/></li>)}</ul><h3 className="text-xl font-bold">Corrections log</h3><p>December 15, 2026 — initial editorial draft. Material corrections will be dated and explained here.</p><p className="text-sm">AI-assisted drafting; editorial review pending.</p></section>
 </article>
}
