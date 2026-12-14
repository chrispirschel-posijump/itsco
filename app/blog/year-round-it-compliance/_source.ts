// Post 18 (January to June 2027 sprint). Drafted December 2026 for March 29,
// 2027 publish. Targets `it compliance` and `compliance as a service` to lift
// /compliance-as-a-service. HIPAA and CMMC posts keep their own keywords.
// No compliance pricing, and no managed IT price range, on this page.
//
// Sources verified December 14, 2026:
//  - HHS 2026 Privacy Final Rule page (text supplied by Chris): issued
//    November 16, 2026; shorter access response time; acknowledgment of the
//    Notice of Privacy Practices no longer required; effective 60 days after
//    publication. HHS's page does NOT state the day counts below.
//  - DLA Piper (Nov 24, 2026) and HIPAA Journal (Nov 19, 2026): 15 calendar
//    days with one 30-day extension; fee schedule posting; comply by
//    July 19, 2027.
//  - 45 CFR 164.308 and 164.316: periodic evaluation, six-year retention.
//  - 32 CFR 170.15, 170.16, 170.22: Level 1 yearly self-assessment, Level 2
//    every three years, affirmation after each assessment and yearly.
//
// PRE-PUBLISH VERIFY (regulatory): CMMC Phase 2 status, HIPAA Security Rule
// proposal status, and the July 19, 2027 date, before March 29.

import type { BlogBlock } from '@/components/BlogPost'

export const ARTICLE: readonly BlogBlock[] = [
  {
    type: 'p',
    text: "IT compliance is the work of proving, at any time, that your systems and habits meet the rules your business answers to. The audit is one day. The work runs all year. Compliance as a service means a provider keeps that work moving for you: the reviews, the testing, the training records, and the evidence. This post shows what a full year looks like for HIPAA, CMMC, and cyber insurance, what changes for HIPAA in 2027, and which responsibilities stay with you no matter who you hire.",
  },

  { type: 'h2', text: 'Why Companies Drift After an Audit' },
  {
    type: 'p',
    text: "Nobody decides to fall out of compliance. It happens through ordinary business. Someone leaves, and their account stays active. A department buys a new online tool and puts customer data in it. A policy says backups are tested every quarter, and the person who tested them changed jobs. Nine months later, the binder describes a company that no longer exists.",
  },
  {
    type: 'p',
    text: "The result is a scramble before each audit or renewal, followed by another slow slide. Spreading the work across the year costs less effort, and it means you can answer a customer, an insurer, or a regulator the week they ask.",
  },

  { type: 'h2', text: 'What a Year of Compliance Work Looks Like' },
  {
    type: 'p',
    text: 'The exact list depends on your rules and your contracts, but most programs follow a rhythm like this:',
  },
  {
    type: 'table',
    headers: ['When', 'What gets done', 'The proof it leaves'],
    rows: [
      ['Every month', 'Review security alerts and activity logs, install updates, and remove old accounts', 'Review notes, update reports, and access lists'],
      ['Every quarter', 'Test restoring from backup, scan for weaknesses, and review who can reach sensitive data', 'Test results, scan reports, and sign-offs'],
      ['Every year', 'Update the risk analysis, review policies, train employees, and rehearse an incident', 'Dated risk analysis, approved policies, training records, and exercise notes'],
      ['When something changes', 'Review the risk of a new system, vendor, location, or acquisition', 'A short written assessment and a signed vendor agreement'],
    ],
    caption: 'A typical schedule, based on common practice. Your own rules may set different timing.',
  },

  { type: 'h2', text: 'What HIPAA, CMMC, and Cyber Insurance Expect Over Time' },
  {
    type: 'ul',
    items: [
      "**HIPAA** doesn't set a fixed schedule for most security work. The [Security Rule](https://www.law.cornell.edu/cfr/text/45/164.308) requires a risk analysis and a periodic evaluation, repeated when your operations change. Required documentation must be [kept for six years](https://www.law.cornell.edu/cfr/text/45/164.316). Many organizations update the risk analysis every year, because it's easier to defend.",
      '**CMMC** is specific. Level 1 contractors assess themselves every year. Level 2 contractors do a self-assessment every three years. At both levels, a senior official must [affirm compliance every year](https://www.law.cornell.edu/cfr/text/32/170.22). The requirement for outside assessments was suspended in July 2026, but these obligations were not. Our [CMMC guide](/blog/cmmc-2-nc-defense-contractors) explains the difference.',
      "**Cyber insurance** runs on your renewal date. The application asks which protections you have in place, and a wrong answer can put a claim at risk. Keep proof for each answer all year. Our [cyber insurance guide](/blog/cyber-insurance-requirements-for-small-business) lists what insurers look for.",
    ],
  },
  {
    type: 'p',
    text: 'There is a lot of overlap. Multi-factor sign-in, tested backups, activity logs, and training records support all three. A good program collects that evidence once and uses it everywhere.',
  },

  { type: 'h2', text: "What's Changing for HIPAA in 2027" },
  {
    type: 'p',
    text: "In November 2026, the Department of Health and Human Services issued a [final rule updating the HIPAA Privacy Rule](https://www.hhs.gov/hipaa/for-professionals/privacy/2026-privacy-final-rule/index.html). Organizations must comply with the new requirements [by July 19, 2027](https://www.dlapiper.com/en/insights/publications/2026/11/hhs-finalizes-hipaa-privacy-rule-changes-to-right-of-access-key-points). For most medical practices, these are the changes to plan for:",
  },
  {
    type: 'ul',
    items: [
      '**Less time to answer record requests.** You will have 15 calendar days instead of 30, with one 30-day extension available.',
      '**Clearer fees.** If you have a website, your fee schedule must be posted there, and patients must be able to get it at your office.',
      '**Less paperwork at check-in.** You no longer have to ask patients to sign that they received your Notice of Privacy Practices. You still have to provide the notice, and its wording will need an update.',
      '**Access through health apps.** Patients can ask for their electronic records through a personal health app, if your system can provide them that way.',
    ],
  },
  {
    type: 'p',
    text: "The 15-day limit deserves attention first. Time your last few requests from start to finish. If any took more than two weeks, fix the process before summer. A separate proposal to strengthen the HIPAA Security Rule was still not final when we wrote this, so follow it, but don't buy anything because of it yet. For the wider picture, see our [90-day HIPAA roadmap](/blog/hipaa-compliance-90-day-roadmap-small-practice).",
  },
  {
    type: 'callout',
    text: '**Could you prove compliance this week if someone asked?** Book a free 30-minute call with Mike Savino to talk through the rules you answer to, and what it would take to stay ready all year.',
    cta: {
      label: 'Book a Free Consultation',
      href: 'https://calendly.com/msavino-itsco/30-minute-free-consultation-with-itsco?utm_source=blog&utm_medium=inline&utm_campaign=it-compliance-mid',
    },
  },

  { type: 'h2', text: 'What a Provider Handles, and What Stays With You' },
  {
    type: 'p',
    text: '[Compliance as a service](/compliance-as-a-service) takes most of the work off your team. It does not take the responsibility off your company. Be careful with anyone who says it does.',
  },
  {
    type: 'table',
    headers: ['A provider can handle', 'Stays with your company'],
    rows: [
      ['Running the calendar and chasing the deadlines', 'Deciding which risks to accept'],
      ['Monitoring, updates, scans, and backup tests', 'Approving policies, and following them'],
      ['Drafting policies and the risk analysis', 'Signing affirmations and insurance applications'],
      ['Training employees and tracking completion', 'Holding people to the training'],
      ['Collecting evidence and preparing for audits', 'Telling the provider when the business changes'],
    ],
  },
  {
    type: 'p',
    text: "You should also name one person inside the company to own the program. It doesn't have to be a full-time job at most mid-size companies, but it does have to be somebody's job. For industry-specific help, see our [HIPAA](/hipaa-compliance-services) and [CMMC](/cmmc-compliance-services) services.",
  },

  { type: 'h2', text: 'How to Tell If Your Program Is Working' },
  { type: 'p', text: 'Ask for these four things today, without warning:' },
  {
    type: 'ul',
    items: [
      'The date and the top three findings of your last risk analysis',
      'The result of your last backup restore test',
      'A list of everyone who can reach your most sensitive data',
      'Training records for the last three people you hired',
    ],
  },
  {
    type: 'p',
    text: "If they arrive within a day, your program is working. If they take a week, or don't exist, you've found where to start. Compliance that only works with advance notice is audit preparation, and that's a much more expensive way to do it.",
  },
]
