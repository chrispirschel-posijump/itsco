// Post 24 (January to June 2027 sprint). Drafted December 2026 for June 21,
// 2027 publish. Supports /charlotte-it-consulting through internal links. Does
// NOT target `charlotte it consulting` in its title or headings, so it won't
// compete with the city pages.
//
// Sources verified December 14, 2026:
//  - BLS, Charlotte-Concord-Gastonia metro, October 2026 PRELIMINARY jobs, not
//    seasonally adjusted: total 1,421,300; financial activities 128,300;
//    education and health 162,200; manufacturing 105,000; trade,
//    transportation, and utilities 288,000; mining, logging, and construction
//    89,400 (+5.4% in 12 months); professional and business 234,700.
//    RECHECK BEFORE PUBLISH: a new month comes out each month.
//  - FTC Safeguards Rule guide; 16 CFR 314.6 (under 5,000 consumers).
//  - IRS Publication 5708 (Rev. 8-2024): written plan required by law, and
//    tax and accounting professionals are covered regardless of size.
//  - NC State Bar Rule 1.6(c): reasonable efforts to protect client data.

import type { BlogBlock } from '@/components/BlogPost'

export const ARTICLE: readonly BlogBlock[] = [
  {
    type: 'p',
    text: "Charlotte's key industries include finance, healthcare, manufacturing, logistics, construction, and professional services. Each one depends on technology in a different way, faces different rules, and loses money differently when systems go down. This post looks at what each industry needs from IT, and the questions to ask any provider who says they know your business.",
  },

  { type: 'h2', text: 'Charlotte by the Numbers' },
  {
    type: 'p',
    text: 'The Charlotte metro area had about 1.42 million jobs in October 2026, up 2.1% in a year, according to early figures from the [Bureau of Labor Statistics](https://www.bls.gov/regions/southeast/nc_charlotte_msa.htm). Here is how these industries compare:',
  },
  {
    type: 'table',
    headers: ['Industry group', 'Jobs', 'Biggest IT worry'],
    rows: [
      ['Trade, transportation, and utilities', '288,000', 'Systems that stop, and shipments that stop with them'],
      ['Professional and business services', '234,700', 'Confidential client information'],
      ['Education and health services', '162,200', 'Patient records, and access to them'],
      ['Financial activities', '128,300', 'Fraud, and proof of good security'],
      ['Manufacturing', '105,000', 'Older machines on a modern network'],
      ['Construction, mining, and logging', '89,400', 'Payment fraud, and crews on the move'],
    ],
    caption: 'Jobs: Bureau of Labor Statistics, Charlotte-Concord-Gastonia metro area, October 2026, preliminary. The groups are broad. Financial activities includes real estate, for example.',
  },

  { type: 'h2', text: 'Finance and Insurance' },
  {
    type: 'p',
    text: "Charlotte is known for its big banks, but many of the companies around them are much smaller: mortgage brokers, lenders, advisors, and insurance agencies. They hold sensitive data, and larger partners often ask them to prove it's protected.",
  },
  {
    type: 'p',
    text: "Many of these businesses fall under the FTC's [Safeguards Rule](https://www.ftc.gov/business-guidance/resources/ftc-safeguards-rule-what-your-business-needs-know), which covers companies such as mortgage brokers, finance companies, and tax preparers. It requires a written security program, a qualified person in charge, multi-factor sign-in, and encrypted customer data. Companies with information on fewer than 5,000 consumers are excused from [some of the rule](https://www.law.cornell.edu/cfr/text/16/314.6), but not all of it. Banks and credit unions answer to their own regulators.",
  },
  {
    type: 'p',
    text: "**What to ask a provider:** Can you help us answer a partner's security questionnaire, with proof? See our [IT services for financial companies](/financial-services-it).",
  },

  { type: 'h2', text: 'Healthcare' },
  {
    type: 'p',
    text: "Large health systems have their own IT departments. Independent practices, clinics, and the companies that serve them don't, yet they follow the same HIPAA rules. They also can't wait until Monday. When records are offline, appointments stop.",
  },
  {
    type: 'p',
    text: 'The priorities are a current risk analysis, signed agreements with every vendor that handles patient data, tested backups, and a way to keep seeing patients during an outage.',
  },
  {
    type: 'p',
    text: "**What to ask a provider:** Will you sign a business associate agreement, and what's your plan if our records system goes down at 9 a.m.? See our [healthcare IT services](/healthcare-managed-it-services).",
  },

  { type: 'h2', text: 'Manufacturing' },
  {
    type: 'p',
    text: "A factory often runs machines that are 20 years old next to software bought last month. The machines may not accept updates, and replacing them could cost millions. So the network has to protect them, usually by keeping production equipment separate from email and office computers.",
  },
  {
    type: 'p',
    text: 'Contracts bring rules too. Suppliers to the Department of Defense may have to meet [CMMC requirements](/blog/cmmc-2-nc-defense-contractors), and other large customers send security questionnaires of their own.',
  },
  {
    type: 'p',
    text: '**What to ask a provider:** Have you worked on a production floor, and how do you schedule updates around our shifts? See our [manufacturing IT services](/manufacturing-it).',
  },

  { type: 'h2', text: 'Logistics and Distribution' },
  {
    type: 'p',
    text: 'In a warehouse, a weak wireless signal shows up as slow picking and late trucks. Scanners, label printers, dispatch software, and customer tracking all depend on the network, often around the clock. A short outage at 2 a.m. can push back the whole next day.',
  },
  {
    type: 'p',
    text: 'The priorities are strong wireless coverage, a backup internet connection, and support during every shift.',
  },
  {
    type: 'p',
    text: '**What to ask a provider:** Who answers the phone at 2 a.m., and can they fix the problem or only log it? See our [transportation and logistics IT services](/transportation-logistics-it-services).',
  },

  { type: 'h2', text: 'Construction' },
  {
    type: 'p',
    text: 'Construction, grouped with mining and logging, grew 5.4% in a year, the fastest of any group in the federal figures. Growing builders add job sites, tablets, and subcontractors faster than they add office staff.',
  },
  {
    type: 'p',
    text: "Payment fraud deserves special attention. Builders send large payments to many vendors, and a criminal only needs one convincing email with new bank details. The best defense is a simple rule: confirm every change by calling a number you already have. Good email security helps, and it doesn't replace the call.",
  },
  {
    type: 'p',
    text: '**What to ask a provider:** How quickly can you set up a new job site, and how do you shut off access when a subcontractor leaves? See our [construction IT services](/construction-it-services).',
  },

  { type: 'h2', text: 'Law and Accounting Firms' },
  {
    type: 'p',
    text: "These firms hold other people's secrets, and they work to deadlines that don't move. North Carolina's [rules for lawyers](https://www.ncbar.gov/for-lawyers/ethics/rules-of-professional-conduct/rule-16-confidentiality-of-information/) call for reasonable efforts to prevent unauthorized access to client information.",
  },
  {
    type: 'p',
    text: 'Tax and accounting firms have a more specific duty. The [IRS](https://www.irs.gov/pub/irs-pdf/p5708.pdf) says the law requires them to have a written information security plan, and that the Safeguards Rule covers them regardless of size. A sole practitioner can keep it short, but still needs one.',
  },
  {
    type: 'p',
    text: "**What to ask a provider:** Can you help us write a security plan and keep it current, and how do you handle changes during our busy season? See our services for [law firms](/legal-and-law-firm-it-services) and [accounting firms](/accounting-firm-it-services).",
  },
  {
    type: 'callout',
    text: "**Want to compare notes on your industry?** Book a free 30-minute call with Mike Savino. You'll talk through the risks that matter most for a company like yours, and what to fix first.",
    cta: {
      label: 'Book a Free Consultation',
      href: 'https://calendly.com/msavino-itsco/30-minute-free-consultation-with-itsco?utm_source=blog&utm_medium=inline&utm_campaign=charlotte-industries-mid',
    },
  },

  { type: 'h2', text: 'What Every Charlotte Company Needs' },
  { type: 'p', text: 'The details differ, but the foundation is the same in every industry:' },
  {
    type: 'ul',
    items: [
      'Multi-factor sign-in on email, remote access, and financial systems',
      'Backups that someone has tested by restoring from them',
      'Someone who responds to security alerts, including nights and weekends',
      'One person in charge of shutting off accounts when people leave',
      'A plan for the next two or three years, tied to what the business wants to do',
    ],
  },

  { type: 'h2', text: 'How to Tell If a Provider Knows Your Industry' },
  {
    type: 'ul',
    items: [
      'They ask how you make money before they ask about your servers',
      'They can name the rules that apply to you, and the ones that don\'t',
      'They know the main software in your field, and who to call when it breaks',
      'They can introduce you to a client in a similar business',
      'They ask about your busy season before they suggest a start date',
    ],
  },
  {
    type: 'p',
    text: "You don't need a provider that serves only your industry. You need one that understands how yours works, and plans around it. ITSco has worked with North Carolina businesses since 1996. If you're weighing a bigger change, start with our [IT consulting in Charlotte](/charlotte-it-consulting). For day-to-day help, see [IT support in Charlotte](/it-support-charlotte).",
  },
]
