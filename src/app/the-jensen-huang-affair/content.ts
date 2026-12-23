// Editorial research inventory. Do not promote a lead to verified fact without primary evidence.
export const topics = [
 {title:'National security and export controls', question:'What controls apply to advanced chips, and how is compliance monitored across the supply chain?', notes:'5240–5242, 5255'},
 {title:'Distribution and customer due diligence', question:'How are downstream customers identified, and what checks apply to distributors and data centers?', notes:'5245–5246, 5249'},
 {title:'The fungibility of compute', question:'How do physical chip transfers differ from remote access to computing capacity?', notes:'5248, 5253'},
 {title:'Corporate governance and Washington', question:'How should board independence, succession and government involvement be assessed?', notes:'5243–5244, 5247'},
 {title:'Fleet Intelligence', question:'What can location and identity verification establish, and what are its limitations?', notes:'5250, 5253'},
 {title:'Intellectual property and AI competition', question:'How do model distillation, export policy and international competition intersect?', notes:'5251, 5254, 5256'},
] as const

export const coverage = [
 {date:'2026-12-16', title:'Chinese military Nvidia procurement requests and the next Senate hearing', href:'/news/2026-12-16-nvidia-china-military-procurement-lutnick-hearing', description:'Strider identifies 304 procurement efforts, 64 for already-restricted hardware. WSJ reports a separate CSET count. Requests do not establish receipt, a legal violation or personal wrongdoing.'},
 {date:'2026-12-03', title:'Senate hearing: key exchanges, senator by senator', href:'/blog/jensen-huang-senate-banking-hearing-transcript-december-3-2026', description:'Existing FG reporting compiled from media accounts; not an official transcript.'},
 {date:null, title:'The Nvidia investigation: what each party said', href:'/blog/nvidia-investigation-what-each-party-said', description:'Existing background reporting; original sources require review.'},
 {date:null, title:'Compute: Nvidia’s 15-year outlook', href:'/blog/compute-nvidia-15-year-outlook', description:'Related financial research.'},
] as const

export const pending = [
 'Locate the official hearing recording and transcript, and map notes to speakers and timestamps.',
 'Verify corporate announcements and the chronology against original documents.',
 'Recheck the December 17 hearing schedule and obtain the recording, written testimony and any enforcement documents when available.',
 'Record corrections and additions with dates and source links.',
] as const
