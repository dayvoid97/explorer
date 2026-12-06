import type { Metadata } from 'next'
import Link from 'next/link'
import { topics, coverage, pending } from './content'

export const metadata: Metadata = {
 title: 'The Jensen Huang Affair',
 description: 'Financial Gurkha editorial dossier on congressional oversight, compute and corporate governance.',
 robots: { index: false, follow: false },
 alternates: { canonical: 'https://financialgurkha.com/the-jensen-huang-affair' },
}

const sections = [['record','The record'],['testimony','The testimony'],['issues','The issues'],['documents','Documents'],['next','What’s next']] as const

export default function JensenHuangAffair() {
 return (
  <article className="mx-auto max-w-5xl px-4 sm:px-6 py-10 space-y-12">
   <header className="space-y-5 border-b border-current/20 pb-8">
    <p className="font-mono text-xs uppercase tracking-widest">Financial Gurkha / Special coverage / Editorial draft</p>
    <h1 className="text-5xl sm:text-7xl leading-none font-bold" style={{fontFamily:"'Freight Big Pro', serif"}}>The Jensen Huang Affair</h1>
    <p className="text-xl font-medium">Capital. Compute. National security. Corporate governance.</p>
    <p className="max-w-2xl text-lg">An evolving editorial dossier examining the questions surrounding NVIDIA, congressional oversight and the global competition for artificial intelligence.</p>
    <p className="text-sm border border-current/20 p-4">Research draft — not a verified public record. The hearing notes and existing reporting are research inputs. The title does not imply a finding of wrongdoing.</p>
    <nav aria-label="Dossier sections" className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium">
     {sections.map(([id,label]) => <a key={id} href={'#'+id} className="underline underline-offset-4">{label}</a>)}
    </nav>
   </header>
   <section id="record" className="scroll-mt-32 space-y-4">
    <h2 className="text-3xl font-bold">The record</h2>
    <p>Existing Financial Gurkha coverage provides the starting point for a chronology. Publication dates below identify reporting, not independently verified event dates.</p>
    {coverage.map(item => <div key={item.href} className="border-t border-current/20 py-4 space-y-2">
     {item.date && <time dateTime={item.date} className="font-mono text-xs">{item.date}</time>}
     <h3 className="text-xl font-semibold"><Link className="underline underline-offset-4" href={item.href}>{item.title}</Link></h3>
     <p>{item.description}</p>
    </div>)}
   </section>
   <section id="testimony" className="scroll-mt-32 space-y-4">
    <h2 className="text-3xl font-bold">The testimony</h2>
    <p>The editorial research includes 17 handwritten pages identified by their author as notes from a bipartisan Senate hearing. They are not a verbatim transcript. Questions, responses and quotations will be added after checking the official record.</p>
    <p>Each verified exchange will identify the speaker, question, response, source timestamp and outstanding questions. Statements and allegations will remain attributed.</p>
   </section>
   <section id="issues" className="scroll-mt-32 space-y-5">
    <h2 className="text-3xl font-bold">The issues</h2>
    <p>Research questions drawn from the hearing notes, not findings of misconduct.</p>
    <div className="grid gap-5 md:grid-cols-2">
     {topics.map((topic,i) => <div key={topic.title} className="border border-current/20 p-5 space-y-3">
      <p className="font-mono text-xs">{String(i+1).padStart(2,'0')}</p>
      <h3 className="text-xl font-semibold">{topic.title}</h3><p>{topic.question}</p>
     </div>)}
    </div>
   </section>
   <section id="documents" className="scroll-mt-32 space-y-4">
    <h2 className="text-3xl font-bold">Documents and sources</h2>
    <p>No official hearing recording or transcript has yet been independently verified for this dossier. Original notes remain in the internal editorial archive.</p>
    <p>Primary records will be added here with issuer, date and direct source links.</p>
   </section>
   <section id="next" className="scroll-mt-32 space-y-4">
    <h2 className="text-3xl font-bold">What’s next</h2>
    <ul className="list-disc pl-5 space-y-2">{pending.map(item => <li key={item}>{item}</li>)}</ul>
    <p>No upcoming event dates are confirmed for publication in this draft.</p>
   </section>
   <section className="border-t border-current/20 pt-6 space-y-2">
    <h2 className="text-xl font-semibold">Editorial updates and corrections</h2>
    <p>Initial research draft. Subsequent changes will identify the date, source and nature of each material correction.</p>
   </section>
  </article>
 )
}
