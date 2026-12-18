// Post 17 (January to June 2027 sprint). Drafted December 2026 for March 15,
// 2027 publish. Targets `soc as a service` and `managed soc` to lift
// /managed-soc. `mdr vs soc` and `siem vs soc` are covered in the FAQs.
//
// Sources verified December 14, 2026:
//  - Sophos 2026 Active Adversary Report: 88.10% of ransomware deployed
//    outside business hours (8am to 6pm, Monday to Friday, local time).
//    661 cases handled November 2024 to October 2025; 84% of them came from
//    organizations under 1,000 employees.
//  - BLS OOH, information security analysts: $129,180 median, May 2025.
//  - BLS ECEC (2026 Q3, September 2026): benefits are 30.0% of total compensation.
//    $129,180 / 0.70 = ~$184,500. Five analysts = ~$920,000.
//    168 hours a week / 40 = 4.2 people for one seat, before time off.
//  - 45 CFR 164.308 and 164.312: activity review, incident response, and
//    audit controls. No 24/7 monitoring requirement in the text.
//
// BLS ECEC verified December 16, 2026: September 2026 private industry
// benefits still 30.0%, figures unchanged.
// PRE-PUBLISH VERIFY: the CMMC program status before March 15.

import type { BlogBlock } from '@/components/BlogPost'

export const ARTICLE: readonly BlogBlock[] = [
  {
    type: 'p',
    text: "You need 24/7 security monitoring if an attack that starts on Friday night could do serious damage before anyone looks on Monday. For most companies with 50 to 500 people, the answer is yes. That doesn't mean you need to build your own security operations center, or SOC. It means someone has to see the alert at 2 a.m., know whether it's real, and have permission to act on it. This post explains what a managed SOC, MDR, and SIEM each do, what it costs to staff the work yourself, and how to decide what to buy.",
  },

  { type: 'h2', text: 'What Happens When an Alert Arrives at 2 a.m.' },
  {
    type: 'p',
    text: "Attackers prefer to work when you don't. In [Sophos's 2026 Active Adversary Report](https://www.sophos.com/en-us/blog/2026-sophos-active-adversary-report), 88% of ransomware was launched outside normal business hours. The report covers 661 cases its teams handled between November 2024 and October 2025, and 84% came from organizations with fewer than 1,000 employees.",
  },
  {
    type: 'p',
    text: "Most companies already own tools that would raise an alert. The problem is what happens next. If the alert lands in a shared inbox, it waits until morning. If it goes to an IT manager's phone, it depends on whether they wake up, and whether they can tell a real attack from a false alarm. Detection only helps when somebody responds.",
  },

  { type: 'h2', text: 'SIEM, SOC, and MDR in Plain English' },
  {
    type: 'p',
    text: "The three terms get mixed together because they overlap. The simplest way to separate them is to ask what each one is: a tool, a team, or a service.",
  },
  {
    type: 'table',
    headers: ['', 'SIEM', 'SOC', 'MDR'],
    rows: [
      ['What it is', 'A tool', 'A team', 'A service'],
      ['Stands for', 'Security information and event management', 'Security operations center', 'Managed detection and response'],
      ['What it does', 'Collects activity records from your systems and flags patterns', 'Watches alerts, investigates them, and directs the response', 'Finds threats on your systems and acts to stop them'],
      ['Who responds', 'Nobody, unless people are watching it', 'The analysts on shift', "The provider's analysts, within the limits you agree on"],
      ['Best for', 'Keeping searchable records for investigations and audits', 'Watching your whole environment: network, cloud, email, and computers', 'Fast protection for computers and servers'],
    ],
    caption: 'Providers draw these lines differently. Ask what is included instead of relying on the label.',
  },
  {
    type: 'p',
    text: 'They work best together. A [SIEM](/siem-services) without people is an expensive archive. A [managed SOC](/managed-soc), also sold as SOC as a service, gives you the people, and usually the SIEM they work from. [MDR](/mdr-monitoring-and-response) is often the quickest way to start, because it covers the devices attackers go after first.',
  },

  { type: 'h2', text: 'What It Costs to Staff Your Own SOC' },
  {
    type: 'p',
    text: "There are 168 hours in a week. At 40 hours each, it takes more than four people to keep one chair filled, and at least five once you allow for vacations and sick days. That's one analyst on shift at a time, with no backup.",
  },
  {
    type: 'p',
    text: "The Bureau of Labor Statistics puts median pay for [information security analysts](https://www.bls.gov/ooh/computer-and-information-technology/information-security-analysts.htm) at $129,180 (May 2025). Benefits make up 30% of total compensation for private industry workers, according to the BLS [Employer Costs for Employee Compensation](https://www.bls.gov/news.release/ecec.nr0.htm) survey. That comes to about $184,500 per analyst, or roughly $920,000 a year for five, before you buy any software.",
  },
  {
    type: 'p',
    text: "For most mid-size companies, that rules out building one. A managed SOC spreads the same round-the-clock team across many clients, so you pay for a share of it. To see how security fits into the rest of your IT budget, try the [IT investment calculator](/it-investment-calculator).",
  },
  {
    type: 'callout',
    text: "**Who would answer an alert at your company tonight?** If you're not sure, book a free 30-minute call with Mike Savino. You'll come away knowing what you already have covered, and where the gaps are.",
    cta: {
      label: 'Book a Free Consultation',
      href: 'https://calendly.com/msavino-itsco/30-minute-free-consultation-with-itsco?utm_source=blog&utm_medium=inline&utm_campaign=managed-soc-mid',
    },
  },

  { type: 'h2', text: 'Who Needs 24/7 Coverage, and Who Can Start Smaller' },
  { type: 'p', text: 'You should have round-the-clock coverage if any of these are true:' },
  {
    type: 'ul',
    items: [
      'A day without your systems would stop production, patient care, or billing.',
      'You hold health, financial, or government contract data.',
      'Your cyber insurer asks about 24/7 monitoring. Many do, and our guide to [cyber insurance requirements](/blog/cyber-insurance-requirements-for-small-business) explains how to show you have it.',
      'You have a small IT team, and nobody is officially on call.',
    ],
  },
  {
    type: 'p',
    text: "You can start smaller if you're a lower-risk business with few systems and simple data. In that case, put MDR on every computer and server, require multi-factor sign-in everywhere, and test your backups. Add broader monitoring as the business grows. Watching everything matters less than having someone respond to the things you do watch.",
  },

  { type: 'h2', text: 'How Monitoring Supports Compliance' },
  {
    type: 'ul',
    items: [
      "**HIPAA:** the Security Rule calls for [regular review of system activity](https://www.law.cornell.edu/cfr/text/45/164.308), such as audit logs, and for identifying and responding to security incidents. It doesn't use the words \"24/7 monitoring,\" but a monitored environment produces much of the evidence you need.",
      '**CMMC:** contractors that handle controlled unclassified information must meet the NIST SP 800-171 requirements, which include audit logging and incident response.',
      '**Cyber insurance:** insurers want proof as well as a yes. Monitoring reports and response records give you something to show at renewal.',
    ],
  },

  { type: 'h2', text: 'Six Questions to Ask Before You Buy' },
  {
    type: 'ul',
    items: [
      '**Who is watching overnight?** Ask whether analysts are working at 2 a.m., or on call and asleep.',
      '**What can you do without calling us?** The most useful answer is that they can disconnect an infected computer or lock an account right away.',
      '**What do you watch?** Computers only, or also email, cloud accounts, firewalls, and servers?',
      '**How quickly do you respond to a serious alert?** Get the time in writing, and ask whether it measures a reply or an action.',
      '**What happens after you contain a threat?** Find out who does the cleanup, and whether it costs extra.',
      '**What will we see each month?** You should get a short report a business leader can read.',
    ],
  },

  { type: 'h2', text: 'How to Decide' },
  {
    type: 'p',
    text: "Start with one exercise. Ask your IT team or provider to walk you through what would happen if ransomware started on a laptop at 2 a.m. on Sunday: who finds out, how, and what they're allowed to do about it. If the answer includes a name, a time, and an action, you're in good shape. If it starts with \"on Monday morning,\" you've found the gap to close first.",
  },
]
