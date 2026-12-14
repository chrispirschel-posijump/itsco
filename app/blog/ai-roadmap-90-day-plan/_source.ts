// Post 15 (January to June 2027 sprint). Drafted December 2026 for
// February 15, 2027 publish. Targets `ai roadmap` and `ai implementation
// roadmap` to lift /ai-strategy-consulting.
//
// LIGHT DRAFT ON PURPOSE: waiting on details from Zack about ITSco's AI
// readiness tool. If it can be named, it belongs in "Days 1 to 30".
//
// Sources verified December 14, 2026:
//  - RSM Middle Market AI Survey 2026: 1,030 respondents, March 5 to 16,
//    2026. 51% is of those who ran pilots in the prior two years.
//  - Deloitte State of AI in the Enterprise 2026 press release: 3,235
//    leaders, August to September 2025.

import type { BlogBlock } from '@/components/BlogPost'

export const ARTICLE: readonly BlogBlock[] = [
  {
    type: 'p',
    text: "An AI roadmap is a short plan that says which business problems you'll use AI to solve, in what order, who owns each one, and how you'll decide whether to keep paying for it. A mid-size company can build a useful one in 90 days. The plan below has three phases of about 30 days, and each ends with a decision for the CEO or CFO. If a phase doesn't produce a decision, it isn't finished.",
  },

  { type: 'h2', text: 'Why AI Pilots Stall' },
  {
    type: 'p',
    text: "Starting is rarely the problem. In [RSM's 2026 Middle Market AI Survey](https://rsmus.com/insights/services/digital-transformation/rsm-middle-market-ai-survey/introduction.html), 51% of respondents who had run AI pilots rated their success as moderate or limited. The leading reasons were data quality (53%) and integration with existing systems (47%). [Deloitte's 2026 survey](https://www.deloitte.com/us/en/about/press-room/state-of-ai-report-2026.html) found that only 25% of respondents had moved 40% or more of their pilots into production.",
  },
  {
    type: 'p',
    text: 'Both surveys include companies much larger than 50 to 500 people, so treat the numbers as direction rather than a benchmark. The lesson still applies: check your data and systems before you choose a tool, and agree on what success means before you start.',
  },

  { type: 'h2', text: 'The 90-Day Plan at a Glance' },
  {
    type: 'table',
    headers: ['Phase', 'What you do', 'What you have at the end', 'The decision'],
    rows: [
      ['Days 1 to 30', 'Take stock and choose', 'A list of current AI use, basic rules, and one or two use cases', 'Which problem is worth a pilot?'],
      ['Days 31 to 60', 'Run one small pilot', 'Real results from a small group', 'Is it working well enough to finish?'],
      ['Days 61 to 90', 'Measure and plan', 'A result, a full cost, and a 12-month plan', 'Fund it, fix it, or stop?'],
    ],
  },

  { type: 'h2', text: 'Days 1 to 30: Take Stock and Choose' },
  {
    type: 'ul',
    items: [
      '**Find out what people already use.** Employees are probably using AI tools you haven\'t approved. Ask without blame, and you\'ll learn where the demand is.',
      '**Set basic rules.** Decide which tools are allowed and what data can never go into them. Our [AI governance guide](/blog/ai-governance-shadow-ai-ceo-guide) covers the minimum.',
      '**Check the data.** For each idea, ask where the information lives, whether it\'s accurate, and who can see it. An [AI readiness assessment](/ai-readiness-assessment) answers this in more depth.',
      '**Choose one or two use cases.** Look for work that is frequent, slow, and easy to measure.',
    ],
  },
  {
    type: 'p',
    text: '**The decision:** which problem is worth a pilot, and which executive owns it. Before you approve a tool, run it through our [five questions for AI pilots](/blog/ai-readiness-for-non-technical-executives).',
  },

  { type: 'h2', text: 'Days 31 to 60: Run One Small Pilot' },
  {
    type: 'p',
    text: "Keep it to one team, one process, and one number. Record how the work performs today before anyone touches the tool, because you can't prove an improvement without a starting point. Then have a person review the AI's output before it reaches a customer, a contract, or your books. A short weekly check-in is enough to catch problems early.",
  },
  {
    type: 'p',
    text: "**The decision:** whether to finish the pilot, adjust it, or end it now. Stopping a weak pilot at day 60 is a good result. It costs far less than renewing one nobody uses.",
  },
  {
    type: 'callout',
    text: "**Want a second opinion on where to start?** Book a free 30-minute call with Mike Savino to talk through your use cases, and which one is most likely to pay off first.",
    cta: {
      label: 'Book a Free Consultation',
      href: 'https://calendly.com/msavino-itsco/30-minute-free-consultation-with-itsco?utm_source=blog&utm_medium=inline&utm_campaign=ai-roadmap-mid',
    },
  },

  { type: 'h2', text: 'Days 61 to 90: Measure, Then Decide' },
  {
    type: 'p',
    text: 'Compare the result with your starting point, and count the whole cost: licenses, setup, training, and the time people spend checking the output. Then choose one of three paths:',
  },
  {
    type: 'ul',
    items: [
      '**Fund it.** The number improved and the cost makes sense. Give it a budget, an owner, and a rollout date.',
      '**Fix it.** The idea is sound, but the data or the process got in the way. Fix that first, and set a date to test again.',
      '**Stop it.** The number didn\'t move. Cancel the tool, remove your data, and write down what you learned.',
    ],
  },

  { type: 'h2', text: 'What Belongs in Months 4 to 12' },
  {
    type: 'p',
    text: "By day 90, you'll know more than any vendor presentation could tell you. Use it to plan the rest of the year: roll out what worked, line up the next one or two use cases, and schedule the data and security work they depend on. Review the plan every quarter, and fold it into your wider [IT roadmap](/blog/2027-it-roadmap-for-ceos) so AI competes for budget on the same terms as everything else. If you want help building it, our [AI strategy consulting](/ai-strategy-consulting) team can work through it with you.",
  },
]
