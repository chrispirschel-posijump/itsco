// Post 20 (January to June 2027 sprint). Drafted December 2026 for April 26,
// 2027 publish. Targets `business continuity and disaster recovery` and
// `backup and disaster recovery` to lift both service pages. The cost of
// downtime stays with Post 5, which it links.
//
// Sources verified December 14, 2026:
//  - Sophos, The State of Ransomware 2026 (report PDF): 2,158 organizations
//    hit by ransomware, 100 to 5,000 employees, surveyed January to March
//    2026. 55% fully recovered within a week (p. 22); median recovery cost
//    $375,000 excluding ransom (p. 21); 66% of those with encrypted data
//    used backups to recover (p. 14, n=1,214).
//  - NIST SP 800-34 Rev. 1 definitions of RTO, RPO, BCP, and DRP.
//  - 45 CFR 164.308(a)(7): backup, disaster recovery, and emergency mode
//    plans are Required; testing and criticality analysis are Addressable.

import type { BlogBlock } from '@/components/BlogPost'

export const ARTICLE: readonly BlogBlock[] = [
  {
    type: 'p',
    text: "Business continuity and disaster recovery answer different questions, and backup answers a third. Backup asks, \"Do we still have our data?\" Disaster recovery asks, \"How do we get our systems running again?\" Business continuity asks, \"How do we keep serving customers until then?\" Having the first doesn't mean you have the other two, and you won't know until you test them. This post explains the difference, the two numbers leadership needs to set, and what to test first.",
  },

  { type: 'h2', text: 'The Difference in One Table' },
  {
    type: 'table',
    headers: ['', 'Backup', 'Disaster recovery', 'Business continuity'],
    rows: [
      ['What it protects', 'Your data', 'Your systems', 'Your ability to operate'],
      ['What it looks like', 'Copies of files, databases, and settings', 'A plan to rebuild systems in the right order', 'A plan for people, customers, suppliers, and work done by hand'],
      ['Who leads it', 'IT or your IT provider', 'IT or your IT provider', 'Leadership, with every department'],
      ['What happens without it', 'Data is gone for good', 'You have the data, and nowhere to run it', 'Systems are coming back, but customers hear nothing'],
      ['How you test it', 'Restore something', 'Rebuild a system on a deadline', 'Rehearse a bad day with your leaders'],
    ],
  },
  {
    type: 'p',
    text: "Each one depends on the one before it. A recovery plan is useless without a good backup, and a continuity plan has to know how long recovery will take.",
  },

  { type: 'h2', text: 'Two Numbers Only Leadership Can Set' },
  {
    type: 'p',
    text: 'Every recovery plan rests on two business decisions. They have technical names, but they are questions of cost and risk:',
  },
  {
    type: 'ul',
    items: [
      '**How long can we be down?** This is the recovery time objective, or RTO. Your phones might need to be back in an hour, while the archive can wait a week.',
      '**How much data can we afford to lose?** This is the recovery point objective, or RPO. If you back up once a night and fail at 4 p.m., you lose most of a day of work.',
    ],
  },
  {
    type: 'p',
    text: 'Set both numbers for each important system, starting with the ones that bring in money or keep people safe. Shorter times cost more, so the right answer is rarely "zero" for everything. If you need help putting a price on an hour offline, our guide to the [cost of IT downtime](/blog/cost-of-it-downtime-for-business) has a simple formula.',
  },

  { type: 'h2', text: 'What Recovery Really Looks Like' },
  {
    type: 'p',
    text: "Recovery usually takes longer than leaders expect. For its [2026 ransomware report](https://www.sophos.com/en-us/content/state-of-ransomware), Sophos surveyed 2,158 organizations that had been hit in the past year, each with 100 to 5,000 employees. Just over half, 55%, had fully recovered within a week. The other 45% took longer. The median cost of recovery was $375,000, not counting any ransom paid.",
  },
  {
    type: 'p',
    text: "Having a backup doesn't make recovery instant. Someone has to confirm the attacker is gone, decide what to restore first, rebuild the systems, and check that the data is right. Every one of those steps goes faster if you've done it before.",
  },

  { type: 'h2', text: 'What to Test First' },
  { type: 'p', text: 'Work through these four tests in order. Each one is harder than the last, and each will teach you something.' },
  { type: 'h3', text: '1. Restore a Single File' },
  {
    type: 'p',
    text: "Pick a file from last month and ask for it back. Time how long it takes. This takes a few minutes of effort, and it proves the backup can be read. A report that says \"backup successful\" doesn't prove that.",
  },
  { type: 'h3', text: '2. Restore a Whole System' },
  {
    type: 'p',
    text: "Rebuild one important system, such as accounting, in a separate test environment. Have someone who uses it every day confirm that it works. Compare the time it took with the target you set.",
  },
  { type: 'h3', text: '3. Walk Through a Bad Day' },
  {
    type: 'p',
    text: "Gather your leaders for 90 minutes and describe a scenario: it's Tuesday morning, nothing turns on, and the phones are down. Who decides what? How do you reach employees without email? What do you tell customers by noon? This is often called a tabletop exercise, and it costs almost nothing.",
  },
  { type: 'h3', text: '4. Rehearse the Real Thing' },
  {
    type: 'p',
    text: "Schedule a weekend to switch your most important systems over to the recovery environment, and run them there. Not every company needs this each year. If a day offline would seriously hurt the business, you do.",
  },
  {
    type: 'callout',
    text: "**When did you last restore something from your backup?** If nobody knows, book a free 30-minute call with Mike Savino. You'll talk through how long a real recovery would take, and which test to run first.",
    cta: {
      label: 'Book a Free Consultation',
      href: 'https://calendly.com/msavino-itsco/30-minute-free-consultation-with-itsco?utm_source=blog&utm_medium=inline&utm_campaign=business-continuity-mid',
    },
  },

  { type: 'h2', text: 'A Simple Testing Schedule' },
  {
    type: 'table',
    headers: ['How often', 'What to test', 'Who takes part'],
    rows: [
      ['Every month', 'Restore a few files', 'IT or your provider'],
      ['Every quarter', 'Restore one important system', 'IT, plus someone who uses it'],
      ['Every year', 'Walk through a bad day', 'The leadership team'],
      ['Every year or two', 'Rehearse a full recovery', 'IT, leadership, and department heads'],
      ['After a big change', 'Repeat the test for anything new', 'IT or your provider'],
    ],
    caption: 'A reasonable starting point for a mid-size company. Adjust it to your risk and your industry rules.',
  },
  {
    type: 'p',
    text: 'Write down the result each time, including what went wrong. Insurers, auditors, and customers may ask for it, and the list of problems becomes your plan for next year.',
  },

  { type: 'h2', text: 'What HIPAA Requires' },
  {
    type: 'p',
    text: "If you handle patient information, some of this isn't optional. The [HIPAA Security Rule](https://www.law.cornell.edu/cfr/text/45/164.308) requires a data backup plan, a disaster recovery plan, and a plan for operating in an emergency. Testing those plans, and ranking which systems matter most, are \"addressable.\" That means you either do them, or document why a different approach is reasonable for you. It does not mean you can ignore them.",
  },

  { type: 'h2', text: 'Who Does What on the First Day' },
  {
    type: 'p',
    text: 'Decide this now, and keep a printed copy somewhere outside the office. Your plan should name a person, and a backup person, for each of these jobs:',
  },
  {
    type: 'ul',
    items: [
      '**Making decisions:** one leader who can approve spending and set priorities',
      '**Running the recovery:** the IT lead or provider who directs the technical work',
      '**Talking to employees:** someone who can reach everyone without company email',
      '**Talking to customers:** someone with a short, honest message ready to adapt',
      '**Calling your insurer and attorney:** early, because your policy may set rules about who you can hire',
    ],
  },
  {
    type: 'p',
    text: "If you only do one thing this month, do the first test. Ask for one file back, and time it. For help with the rest, see our [backup and disaster recovery](/backup-disaster-recovery) and [business continuity planning](/business-continuity-planning) services.",
  },
]
