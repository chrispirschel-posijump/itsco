// Post 19 (January to June 2027 sprint). Drafted December 2026 for April 12,
// 2027 publish. Targets `technology assessment` and `it assessment` to lift
// /it-assessments-strategies. No outside statistics.
//
// OPEN: ITSco's typical assessment length and fee are unconfirmed, so the
// timing is described in general terms and no ITSco price is stated.

import type { BlogBlock } from '@/components/BlogPost'

export const ARTICLE: readonly BlogBlock[] = [
  {
    type: 'p',
    text: "An IT assessment is a structured review of your technology that tells you what you have, what's at risk, what it costs, and what to fix first. A good one ends with documents you can use, whether or not you ever hire the company that wrote them. A poor one ends with a sales proposal. This post covers what a technology assessment should include, what you should receive at the end, and how to tell which kind you're being offered.",
  },

  { type: 'h2', text: 'When an IT Assessment Is Worth Doing' },
  {
    type: 'p',
    text: "You don't need an assessment to fix a slow printer. You need one when a decision is coming and you don't trust the information you have. Common triggers include:",
  },
  {
    type: 'ul',
    items: [
      'A new CEO, CFO, or COO who has inherited an environment nobody can fully explain',
      'A budget request that is hard to judge, such as replacing every server at once',
      'A possible change of IT provider, or the loss of a key IT employee',
      'An acquisition, a new location, or fast hiring',
      'A cyber insurance renewal, a customer security questionnaire, or a compliance deadline',
    ],
  },

  { type: 'h2', text: 'What an IT Assessment Should Cover' },
  {
    type: 'p',
    text: 'The depth will vary with your size and goals, but a full [IT assessment](/it-assessments-strategies) should look at seven areas:',
  },
  {
    type: 'table',
    headers: ['Area', 'The question it should answer'],
    rows: [
      ['Equipment and software', 'What do we own, how old is it, and is it still supported?'],
      ['Network and cloud', 'Can it handle the next two years of growth?'],
      ['Security', 'Where could an attacker get in, and would we notice?'],
      ['Backup and recovery', 'How long would it take to get back to work, and when was that last tested?'],
      ['Compliance', 'Which rules apply to us, and where are the gaps?'],
      ['Spending and vendors', 'What are we paying for, and what are we not using?'],
      ['People and support', 'Who does what, and what happens if they leave?'],
    ],
  },
  {
    type: 'p',
    text: "Compliance is the area most often skipped. If you handle health records, payment data, financial data, or defense contracts, ask for a gap review against the rules that apply to you. If security is your main worry, a focused [cyber risk assessment](/cyber-risk-assessment) goes deeper on that one area.",
  },

  { type: 'h2', text: 'What You Should Have in Hand at the End' },
  {
    type: 'p',
    text: 'Judge an assessment by what it leaves behind. You should receive five things, and own all of them:',
  },
  {
    type: 'ul',
    items: [
      '**An inventory.** Every device, system, license, and vendor contract, with ages and renewal dates.',
      '**A ranked list of risks.** Each one should say what could happen to the business, how likely it is, and how urgent the fix is.',
      '**A plan with costs.** What to do now, this year, and later, with a realistic budget range for each step.',
      '**A summary for leadership.** Two or three pages in plain English that a board member could read.',
      '**A review meeting.** Time to ask questions with the people who did the work, and not only with a salesperson.',
    ],
  },
  {
    type: 'p',
    text: 'Before you agree to anything, ask for a written list of what you will receive, and confirm that you will own all of it. If the list is vague, the report probably will be too.',
  },
  {
    type: 'callout',
    text: "**Wondering if you need an assessment?** Book a free 30-minute call with Mike Savino. Describe the decision you're facing, and you'll get a straight answer on whether an assessment would help.",
    cta: {
      label: 'Book a Free Consultation',
      href: 'https://calendly.com/msavino-itsco/30-minute-free-consultation-with-itsco?utm_source=blog&utm_medium=inline&utm_campaign=it-assessment-mid',
    },
  },

  { type: 'h2', text: 'Assessment or Sales Visit? How to Tell' },
  {
    type: 'p',
    text: "Many providers offer a free assessment. Some are useful, as long as you know what you're getting. These signs will help you tell the difference:",
  },
  {
    type: 'table',
    headers: ['', 'A real assessment', 'A sales visit'],
    rows: [
      ['Starts with', 'Questions about your business', 'A scan of your network'],
      ['Who takes part', 'Leadership, IT, and the people who use the systems', 'Whoever is available'],
      ['Findings', 'Ranked by effect on the business', 'A long list where everything is urgent'],
      ['Recommendations', 'Include things to leave alone', "All point to the provider's own products"],
      ['What you keep', 'The full report, inventory, and plan', 'A proposal'],
    ],
  },
  {
    type: 'p',
    text: "The clearest sign of an honest assessment is a finding that says something is fine. If every part of your IT needs replacing, get a second opinion.",
  },

  { type: 'h2', text: 'How to Prepare, and How Long It Takes' },
  {
    type: 'p',
    text: 'For a mid-size company, plan on weeks instead of days. The number of locations, systems, and compliance rules makes the biggest difference, so ask for a schedule before you start. You can shorten it by gathering a few things first:',
  },
  {
    type: 'ul',
    items: [
      'Twelve months of IT invoices, including software subscriptions paid by credit card',
      'Contracts with IT, internet, phone, and software vendors',
      'Any network diagrams, policies, or past audit reports',
      'Your latest cyber insurance application',
      'A short list of what frustrates your employees most',
    ],
  },
  {
    type: 'p',
    text: "Choose one person to coordinate, and tell your IT team why you're doing it. People share more when they know the goal is a plan and nobody is looking for someone to blame.",
  },

  { type: 'h2', text: 'What to Do in the First 30 Days Afterward' },
  {
    type: 'ul',
    items: [
      '**Week 1:** fix the urgent, low-cost items, such as old user accounts, missing multi-factor sign-in, and untested backups.',
      '**Week 2:** decide which risks you will fix, and which you will accept for now. Write down both.',
      '**Week 3:** put the larger projects in order, and match them to your budget. Our [IT roadmap guide](/blog/2027-it-roadmap-for-ceos) shows how.',
      '**Week 4:** assign an owner and a date to each project, and schedule a quarterly check-in.',
    ],
  },
  {
    type: 'p',
    text: "If spending was the reason you started, an [IT ROI assessment](/it-roi-assessment) looks more closely at what your money returns, and the [IT investment calculator](/it-investment-calculator) gives you a quick first comparison. Whatever you choose, the test is the same. A month after the assessment ends, something should be different.",
  },
]
