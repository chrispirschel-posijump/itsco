// Post 21 (January to June 2027 sprint). Drafted December 2026 for May 10,
// 2027 publish. Targets `cybersecurity consulting` (largest keyword in the
// sprint) and `virtual ciso` to lift /cybersecurity-consulting-services.
// SOC, MDR, and SIEM definitions stay with Post 17, which it links.
//
// Source verified December 14, 2026: FTC Safeguards Rule business guide.
// The Qualified Individual may work for a service provider; the company
// must name a senior employee to supervise; "the buck still stops with you."

import type { BlogBlock } from '@/components/BlogPost'

export const ARTICLE: readonly BlogBlock[] = [
  {
    type: 'p',
    text: "Cybersecurity consulting tells you what to fix and why. Managed security does the daily work of protecting you. One gives you decisions, and the other gives you coverage. A virtual CISO, or chief information security officer, is the person who connects the two and answers for both. Companies run into trouble when they buy one and expect another. This post explains what each delivers, where the common mismatches are, and which to buy first.",
  },

  { type: 'h2', text: 'The Three Options Side by Side' },
  {
    type: 'table',
    headers: ['', 'Cybersecurity consulting', 'Managed security', 'Virtual CISO'],
    rows: [
      ['What you get', 'Expert advice on a defined question', 'Daily protection and response', 'Part-time security leadership'],
      ['Timing', 'A project with an end date', 'Ongoing, day and night', 'Ongoing, a set amount of time each month'],
      ['What it produces', 'An assessment, a plan, a policy, or test results', 'Blocked threats, handled alerts, and monthly reports', 'Priorities, a budget, and decisions'],
      ['How you usually pay', 'A project fee or hourly rate', 'A monthly fee', 'A monthly fee'],
      ['What it leaves to you', 'Doing the work', 'Deciding what matters most', 'Approving the plan and accepting the risk'],
    ],
  },

  { type: 'h2', text: 'What Cybersecurity Consulting Delivers' },
  {
    type: 'p',
    text: '[Cybersecurity consulting](/cybersecurity-consulting-services) fits when you have a question that needs an expert answer. You might ask:',
  },
  {
    type: 'ul',
    items: [
      'Where are we most exposed, and what should we fix first?',
      'Could an attacker get in, and how far would they get?',
      'What do we need before this audit, contract, or insurance renewal?',
      'Do we have the right policies, and would they hold up?',
    ],
  },
  {
    type: 'p',
    text: "A good consultant leaves you with a short, ranked list and a clear reason for each item. The limit is built in: once the project ends, nobody is watching. The report is accurate on the day it's delivered, and it ages from there.",
  },

  { type: 'h2', text: 'What Managed Security Delivers' },
  {
    type: 'p',
    text: "[Managed security](/fully-managed-cybersecurity) is the work that never finishes: watching for threats, responding to alerts, installing updates, filtering email, and protecting every computer. You're buying people and tools that work while you sleep. Our guide to [managed SOC, MDR, and SIEM](/blog/managed-soc-vs-mdr-vs-siem) explains the parts.",
  },
  {
    type: 'p',
    text: "It also has a limit. A provider protects what's in the agreement. It won't usually tell you that your biggest risk is the way invoices get approved, or that a contract you're about to sign comes with new security requirements. Somebody still has to look at the whole picture.",
  },

  { type: 'h2', text: 'Where a Virtual CISO Fits' },
  {
    type: 'p',
    text: "A virtual CISO is a senior security leader who works with you part time. They set priorities, build the security budget, report to leadership, and make sure the consultants and providers are doing what the business needs. Consider one when:",
  },
  {
    type: 'ul',
    items: [
      'Customers, insurers, or regulators keep asking who is in charge of security',
      'You have several security tools and vendors, and no one directing them',
      "You're working toward a requirement such as HIPAA or CMMC that will take months",
      'Your board or owners want regular updates in plain English',
    ],
  },
  {
    type: 'p',
    text: "You may not need one yet if your needs are simple and your IT provider already brings you a clear plan each quarter. If your gap is wider than security, our comparison of a [vCIO, a fractional CIO, and an IT director](/blog/vcio-vs-fractional-cio-vs-it-director) may be more useful. You can also see how our [virtual executive services](/vcio-vcto-vciso-services) work.",
  },

  { type: 'h2', text: 'Three Mismatches That Waste Money' },
  { type: 'h3', text: '1. A Report Nobody Acts On' },
  {
    type: 'p',
    text: "The company pays for an assessment, gets 40 findings, and has no one with the time to fix them. A year later, it pays for another assessment and gets the same list. If you don't have people to do the work, plan for that before you order the report.",
  },
  { type: 'h3', text: '2. Protection Without Priorities' },
  {
    type: 'p',
    text: "The company buys monitoring and assumes security is handled. The computers are well protected. Nobody has noticed that former employees can still sign in to the accounting system. Coverage is only as good as the decisions about what to cover.",
  },
  { type: 'h3', text: '3. A Leader With Nobody to Lead' },
  {
    type: 'p',
    text: "The company hires a virtual CISO and has no team or provider to carry out the plan. The strategy is sound, and nothing changes. Leadership and daily protection have to arrive together, or close to it.",
  },
  {
    type: 'callout',
    text: "**Not sure which one you need?** Book a free 30-minute call with Mike Savino. Tell him what prompted the question, and he'll help you sort out whether you need advice, coverage, or leadership first.",
    cta: {
      label: 'Book a Free Consultation',
      href: 'https://calendly.com/msavino-itsco/30-minute-free-consultation-with-itsco?utm_source=blog&utm_medium=inline&utm_campaign=cybersecurity-consulting-mid',
    },
  },

  { type: 'h2', text: 'Which to Buy First' },
  {
    type: 'table',
    headers: ['If this sounds like you', 'Start with'],
    rows: [
      ['Nobody is watching your systems at night', 'Managed security'],
      ['You have protection, and no idea if it is enough', 'A consulting assessment'],
      ['A contract, audit, or renewal has a deadline', 'Consulting, with a plan for who does the work'],
      ['You have tools and vendors, and no direction', 'A virtual CISO'],
      ['You just had an incident', 'Containment first, then an assessment'],
    ],
  },
  {
    type: 'p',
    text: 'If money is tight, cover the basics before you pay for advice: multi-factor sign-in, protected computers, tested backups, and someone who responds to alerts. Most assessments will put those at the top of the list anyway.',
  },

  { type: 'h2', text: 'Questions to Ask Before You Hire Anyone' },
  {
    type: 'ul',
    items: [
      '**Who does the work after the report?** Get a name, or a plan to find one.',
      "**Do you sell what you recommend?** Many firms do both, including ours. That can work well, as long as they say so and you're free to choose someone else.",
      '**What is not included?** Ask for the list in writing.',
      '**Who will we talk to each month?** The person in the sales meeting is often not the person you get.',
      '**What will you tell us if something is fine?** A firm that never says "leave it alone" is selling.',
    ],
  },

  { type: 'h2', text: 'You Still Own the Outcome' },
  {
    type: 'p',
    text: "Whichever you choose, accountability stays with your company. The FTC's Safeguards Rule, which covers many financial businesses, shows how regulators see it. It allows your security lead to work for an outside provider. But [the FTC's guide](https://www.ftc.gov/business-guidance/resources/ftc-safeguards-rule-what-your-business-needs-know) adds that \"the buck still stops with you,\" and you must name a senior employee to supervise.",
  },
  {
    type: 'p',
    text: "That's good practice in any industry. Name one leader who can answer three questions at any time: what are our biggest risks, who is working on them, and what have we decided to accept? If nobody can, you know what to buy first.",
  },
]
