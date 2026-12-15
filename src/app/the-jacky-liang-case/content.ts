export const reviewed = '2026-12-15'
export const sources = {
 ap: { name: 'Associated Press — December 14', url: 'https://apnews.com/article/b85842a8f6862ed4724c642b22b8c93c' },
 nbc: { name: 'AP / NBC New York — updated December 15', url: 'https://www.nbcnewyork.com/news/local/jacky-liang-beating-suspects-court-monday/6584572/' },
 cnn: { name: 'CNN — December 14, via KESQ', url: 'https://kesq.com/news/national-world/cnn-national/2026/12/14/teen-charged-as-an-adult-in-jacky-liangs-killing-could-face-life-in-prison-da-says/' },
 abc: { name: 'ABC News — December 14', url: 'https://abcnews.com/US/teen-suspects-brooklyn-chef-subway-killing-due-back/story?id=138873399' },
 wp: { name: 'Washington Post — December 14', url: 'https://www.washingtonpost.com/nation/2026/12/14/naizaya-gaddist-teen-accused-liang-subway-death-case-faces-adult-court/' },
 family: { name: 'The Independent — December 14', url: 'https://www.the-independent.com/bulletin/news/jacky-liang-suspects-subway-killing-court-b3102665.html' },
} as const
type Source = keyof typeof sources
type Entry = { date: string; title: string; detail: string; source: Source }
export const timeline: Entry[] = [
 { date:'2026-12-14', title:'Criminal case remains in Youth Part', detail:'Naizaya Gaddist, 17, pleaded not guilty. Judge Craig Walker declined transfer to Family Court. The ruling concerns jurisdiction, not guilt.', source:'ap' },
 { date:'2026-12-14', title:'Family Court proceedings continue', detail:'The 15-year-old remained detained after a release request was denied. The younger boy’s proceeding was adjourned.', source:'cnn' },
 { date:'2026-12-04', title:'Liang dies', detail:'The 42-year-old chef died in hospital following injuries sustained in November.', source:'nbc' },
 { date:'2026-11-25', title:'Incident in Brooklyn', detail:'Liang was injured in a subway-related assault. Criminal responsibility remains to be adjudicated.', source:'ap' },
]
export const upcoming: Entry[] = [
 { date:'2026-12-17', title:'Brooklyn Family Court — two separate matters', detail:'Reported next appearances for the younger boy and the 15-year-old girl; her release request is expected to be reconsidered. Not confirmed trial dates.', source:'cnn' },
 { date:'2026-12-18', title:'Funeral', detail:'Reported funeral date. A family observance, not a court proceeding.', source:'wp' },
 { date:'2027-02-08', title:'Brooklyn Supreme Court — Youth Part', detail:'Reported next appearance for Gaddist. No trial date established in the sources reviewed.', source:'nbc' },
]
export const cases: { title:string; court:string; charges:string; status:string; source:Source }[] = [
 {title:'17-year-old defendant',court:'Brooklyn Supreme Court, Youth Part',charges:'Reported indictment includes murder, manslaughter and assault-related charges.',status:'Not guilty plea; detained; jurisdiction retained. If convicted of the top charges, reported exposure is 25 years to life.',source:'nbc'},
 {title:'Younger boy, now 13',court:'Brooklyn Family Court',charges:'Reported murder allegations in juvenile proceedings.',status:'Detained; no finding of responsibility reported. Initial placement limits and possible extensions require statutory verification.',source:'nbc'},
 {title:'15-year-old girl',court:'Brooklyn Family Court',charges:'Reported attempted assault, menacing and theft of services charges; no murder charge reported.',status:'Release request denied December 14; further hearing reported.',source:'cnn'},
]
export const voices: {title:string;detail:string;source:Source}[] = [
 {title:'Liang family / attorney Hugh Mo',detail:'The family has called for accountability, public safety and unity rather than vengeance or scapegoating.',source:'family'},
 {title:'Brooklyn District Attorney Eric Gonzalez',detail:'Welcomed the jurisdiction ruling as a step toward accountability for the family.',source:'cnn'},
 {title:'Defense counsel Andrew Friedman',detail:'Disputed the prosecution’s account of responsibility for the fatal injury.',source:'ap'},
 {title:'Mayor Zohran Mamdani',detail:'Explained the division of prosecutorial responsibility between the city and district attorney based on the defendants’ ages.',source:'cnn'},
]
