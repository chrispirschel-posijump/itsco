// Post 22 (January to June 2027 sprint). Drafted December 2026 for May 24,
// 2027 publish. Targets `technology due diligence` and `it due diligence` to
// lift /it-due-diligence-mergers-acquisitions.
//
// Sources verified December 14, 2026:
//  - FTC press release, October 9, 2024: second Starwood breach "began around
//    July 2014 and went undetected until September 2018"; Marriott acquired
//    Starwood in 2016 and was responsible for both brands' data security.
//  - DOJ press release 25-454, May 1, 2025: Raytheon, RTX, and Nightwing
//    agreed to pay $8.4 million; alleged conduct 2015 to 2021, before
//    Nightwing's 2024 purchase. Allegations only, no determination of
//    liability. KEEP THAT WORDING.

import type { BlogBlock } from '@/components/BlogPost'

export const ARTICLE: readonly BlogBlock[] = [
  {
    type: 'p',
    text: "IT due diligence is a review of a company's technology before you buy it, so you know what it will cost you after closing. Buyers study the financials and the contracts closely. The technology often gets a short questionnaire in the last week. That's how a good price turns into an expensive first year. This post covers what buyers miss, what to ask for, and how each finding should affect the deal.",
  },

  { type: 'h2', text: 'Why Technology Gets Reviewed Too Late' },
  {
    type: 'p',
    text: "By the time anyone looks at IT, the price is usually set and everyone wants to finish. The seller's IT person may not know a sale is happening. The answers come from a spreadsheet, and \"no known issues\" gets accepted as a finding. It only means that nobody looked.",
  },
  {
    type: 'p',
    text: 'Start the [IT review](/it-due-diligence-mergers-acquisitions) alongside the financial and legal work, while you can still change the terms. A problem found before closing is something to negotiate. A problem found afterward is a bill.',
  },

  { type: 'h2', text: 'Seven Things Buyers Miss' },
  {
    type: 'ul',
    items: [
      "**Licenses that don't transfer.** Software agreements may not move to a new owner automatically, or may cost more when they do.",
      '**Old equipment.** Servers and network gear near the end of their life become your purchase, usually in the first year.',
      '**One person who knows everything.** If the IT manager leaves after the sale, the passwords and the history may leave too.',
      '**Contracts that renew on their own.** You could inherit three more years with a provider you plan to replace.',
      "**Custom software nobody supports.** It runs the business, and the person who wrote it left years ago.",
      "**Backups that have never been tested.** Ask for the result of the last restore. Don't settle for the policy.",
      '**The cost of joining two companies.** Combining email, networks, accounting, and sign-ins takes time and money, and it is often missing from the budget.',
    ],
  },

  { type: 'h2', text: "The Breach You Can't See Yet" },
  {
    type: 'p',
    text: "The most expensive problem may be one the seller doesn't know about. The best-known example is a large one. According to the [Federal Trade Commission](https://www.ftc.gov/news-events/news/press-releases/2024/10/ftc-takes-action-against-marriott-starwood-over-multiple-data-breaches), attackers got into Starwood's systems around July 2014. Marriott bought Starwood in 2016. The breach wasn't found until September 2018, and the FTC said Marriott was responsible for the data security of both brands after the purchase.",
  },
  {
    type: 'p',
    text: "Your deal may be far smaller, but the lesson is the same. Once you own the company, you own what's inside its network. Have someone look for signs of an intruder before closing, and don't connect the two networks until you've checked again.",
  },

  { type: 'h2', text: 'The Compliance Gaps You Inherit' },
  {
    type: 'p',
    text: "Rules follow the business, so a buyer can end up dealing with promises the seller didn't keep. In May 2025, the Justice Department announced an [$8.4 million settlement](https://www.justice.gov/opa/pr/raytheon-companies-and-nightwing-group-pay-84m-resolve-false-claims-act-allegations-relating) over claims that a defense business hadn't met its cybersecurity requirements between 2015 and 2021. Nightwing, which acquired the business in 2024, was among the companies that agreed to pay. The claims were allegations only, and there was no finding of liability.",
  },
  { type: 'p', text: 'Ask for proof that matches the industry:' },
  {
    type: 'ul',
    items: [
      '**Healthcare:** the latest HIPAA risk analysis, and signed agreements with vendors that handle patient data',
      '**Defense:** the current CMMC status, self-assessment scores, and the latest signed affirmation',
      '**Financial services:** the written security program, and the latest report to the board',
      '**Anyone who takes cards:** the most recent payment card security assessment',
    ],
  },

  { type: 'h2', text: 'How Each Finding Should Affect the Deal' },
  {
    type: 'p',
    text: 'A list of IT problems is not much use to a deal team. Turn each finding into a decision:',
  },
  {
    type: 'table',
    headers: ['What you find', 'What it could cost you', 'What to do about it'],
    rows: [
      ['Equipment past its useful life', 'Replacement in year one', 'Lower the price, or budget for it'],
      ["Licenses that don't transfer", 'New agreements at current prices', 'Make the transfer a condition of closing'],
      ['Signs of a past or current intruder', 'Investigation, notification, and legal costs', 'Pause until it is investigated'],
      ['Missing compliance records', 'Penalties, or lost contracts', 'Ask for protection in the agreement'],
      ['One person holds all the knowledge', 'Outages and delays if they leave', 'Arrange for them to stay, and document now'],
      ['Long contracts you do not want', 'Paying twice during the change', 'Ask the seller to end or renegotiate them'],
    ],
    caption: 'Your attorney and deal advisors should decide how to put these into the agreement.',
  },
  {
    type: 'p',
    text: "Most findings won't stop a deal. They tell you what it really costs. A few should make you willing to walk away, especially a seller who won't let you look.",
  },
  {
    type: 'callout',
    text: "**Looking at an acquisition?** Book a free 30-minute call with Mike Savino before you sign. You'll talk through the timeline, what to ask the seller for, and where the IT risks are likely to be.",
    cta: {
      label: 'Book a Free Consultation',
      href: 'https://calendly.com/msavino-itsco/30-minute-free-consultation-with-itsco?utm_source=blog&utm_medium=inline&utm_campaign=it-due-diligence-mid',
    },
  },

  { type: 'h2', text: 'What to Ask For' },
  {
    type: 'ul',
    items: [
      'An inventory of equipment and software, with ages and license terms',
      'All IT, software, internet, and phone contracts, with renewal dates',
      'IT spending for the past three years',
      'Any security incidents in the past five years, and how they were handled',
      'The most recent security test, backup restore test, and cyber insurance application',
      'A list of who has administrator access, including outside vendors',
      'Time with the person who runs IT',
    ],
  },
  {
    type: 'p',
    text: "If you only have a week, focus on three: signs of an intruder, contracts and licenses, and time with the IT lead. They cover the problems that are hardest to undo. For a company you already own, an [IT assessment](/blog/it-assessment-what-to-expect) covers similar ground at a slower pace. Investors reviewing a technology company may need a deeper look at the product itself, which our [technology due diligence](/tech-due-diligence-for-businesses) service covers.",
  },

  { type: 'h2', text: 'The First 30 Days After Closing' },
  {
    type: 'ul',
    items: [
      '**Day 1:** take control of administrator accounts, website addresses, and backups.',
      '**Week 1:** remove access for anyone who left with the sale, and require multi-factor sign-in.',
      '**Weeks 2 and 3:** check again for intruders, test a backup, and confirm what you were told.',
      '**Week 4:** decide what to combine, what to leave alone, and in what order.',
    ],
  },
  {
    type: 'p',
    text: "Resist the urge to connect everything right away. A few weeks of running separately is inconvenient. Bringing someone else's security problem into your own network is much worse.",
  },
]
