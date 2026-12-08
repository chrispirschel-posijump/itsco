// Content for /it-due-diligence-mergers-acquisitions/
// Rewrite page — new page (in Nav, no live equivalent). Fresh ROI-focused
// content. Primary keyword: "IT due diligence mergers acquisitions".

import type { ServiceSubContent } from '@/components/ServiceSubPage'

export const CONTENT: ServiceSubContent = {
  meta: {
    title: 'IT Due Diligence for Mergers & Acquisitions',
    description:
      'ITSco IT due diligence for M&A — surface hidden technology cost and risk before you sign, and plan the integration before day one. Book a free consultation.',
    canonical: 'https://www.itsco.com/it-due-diligence-mergers-acquisitions',
  },
  serviceName: 'IT Due Diligence for M&A',
  parent: { name: 'IT Strategy & Consulting', href: '/it-management-consulting' },
  hero: {
    eyebrow: 'Strategy · M&A Due Diligence',
    headlineLead: 'IT due diligence that',
    headlineAccent: 'de-risks the deal.',
    body: "In a merger or acquisition, the target's technology can hide real cost and risk. ITSco's IT due diligence surfaces it before you sign — and plans the integration before day one.",
    utmSuffix: 'it-due-diligence-ma-hero',
  },
  heroImage: {
    src: '/images/hero/consulting/pexels-ketut-subiyanto-4963438.jpg',
    alt: 'Reviewing IT due diligence findings for an acquisition',
  },
  intro: {
    eyebrow: 'The Opportunity',
    headlineLead: "Know what you're buying —",
    headlineAccent: 'technically.',
    paragraphs: [
      'Financials and legals get scrutinized in every deal. The IT estate often does not — until integration begins and the surprises start. IT due diligence closes that gap.',
    ],
  },
  stats: [
    { value: '0%', label: 'Of our clients have suffered a serious security breach' },
    { value: '30', label: 'Years in IT assessment and infrastructure strategy' },
    { value: '60%', label: 'Of our clients have stayed with us for 5+ years' },
  ],
  capabilitiesHeading: {
    eyebrow: 'What We Evaluate',
    headlineLead: "The target's technology,",
    headlineAccent: 'fully understood.',
  },
  capabilities: [
    {
      slug: 'ma-infrastructure-review',
      title: 'Infrastructure & Systems Review',
      description: "A full picture of the target's hardware, software, cloud, and network estate.",
    },
    {
      slug: 'ma-security-review',
      title: 'Security & Risk Review',
      description: "The target's cybersecurity posture, exposure, and any active or latent threats.",
    },
    {
      slug: 'ma-cost-review',
      title: 'Cost & Contract Review',
      description: 'Licensing, vendor contracts, technical debt, and the spend hiding inside them.',
    },
    {
      slug: 'ma-scalability',
      title: 'Scalability Assessment',
      description: "Whether the target's technology can carry the combined, post-deal business.",
    },
    {
      slug: 'ma-integration-planning',
      title: 'Integration Planning',
      description: 'A practical plan to merge systems, data, and teams — before day one, not after.',
    },
    {
      slug: 'ma-valuation-input',
      title: 'Valuation & Risk Input',
      description: 'Clear technical findings that inform the deal price, terms, and conditions.',
    },
  ],
  outcomes: {
    eyebrow: 'The Payoff',
    headlineLead: 'No technology surprises',
    headlineAccent: 'after the signature.',
    paragraphs: [
      'The worst M&A technology problems are the ones discovered after close. IT due diligence moves that discovery to before you sign.',
    ],
    bullets: [
      'Hidden IT cost and risk surfaced before you sign',
      'Technical findings that strengthen your negotiating position',
      'An integration plan ready before day one',
      "Confidence the target's tech can carry the combined business",
    ],
    image: {
      src: '/images/supporting/consulting/anthony-tyrrell-Bl-LiSJOnlY-unsplash.jpg',
      alt: 'Business leaders finalizing an acquisition',
    },
  },
  related: {
    heading: 'Explore more strategy & consulting services',
    links: [
      {
        slug: 'tech-due-diligence-for-businesses',
        label: 'Technology Due Diligence',
        href: '/tech-due-diligence-for-businesses',
        description: 'Clear, actionable technology assessment for investors and acquirers.',
      },
      {
        slug: 'it-assessments-strategies',
        label: 'IT Assessment Services',
        href: '/it-assessments-strategies',
        description: 'In-depth evaluations of infrastructure, security, and compliance.',
      },
      {
        slug: 'it-management-consulting',
        label: 'Strategy & Consulting Overview',
        href: '/it-management-consulting',
        description: 'The full ITSco strategy program — leadership, roadmaps, and assessments.',
      },
    ],
  },
  faqHeading: {
    eyebrow: 'FAQ',
    headlineLead: 'IT due diligence for M&A,',
    headlineAccent: 'answered.',
  },
  faqs: [
    {
      question: 'How is this different from your Technology Due Diligence service?',
      answer: [
        "They're closely related. IT Due Diligence for M&A applies the same rigor specifically to a merger or acquisition, with added focus on post-deal integration planning and how findings affect deal terms. We'll scope to your situation.",
      ],
    },
    {
      question: 'When in the deal process should IT due diligence happen?',
      answer: [
        'Before close, ideally during the diligence window alongside financial and legal review, so technical findings can still influence price, terms, and conditions. We can also fast-track a review when timelines are tight.',
      ],
    },
    {
      question: "What does IT due diligence cover before an acquisition?",
      answer: [
        "It reviews the target's servers, endpoints, cloud, and network; its cybersecurity policies, firewalls, and intrusion detection; its disaster recovery and support processes; and its software licensing, vendor contracts, and regulatory compliance. ITSco scores each area and delivers a plain-language report on risks, cost-saving opportunities, and what the combined business will need. See [technology due diligence](/tech-due-diligence-for-businesses).",
      ],
    },
    {
      question: "Can IT problems change the price or terms of a deal?",
      answer: [
        "Yes. After two data breaches came to light at Yahoo, Verizon [cut its purchase price by $350 million](https://www.sec.gov/Archives/edgar/data/0001011006/000119312517049548/d353690dex991.htm) and split certain breach liabilities. Marriott learned after closing: a 2014 attack inside Starwood's systems went undetected until 2018, and the UK regulator [fined Marriott £18.4 million](https://ico.org.uk/media2/migrated/2618524/marriott-international-inc-mpn-20201030.pdf). Finding problems before you sign is what gives you leverage.",
      ],
    },
    {
      question: "What happens to IT after the deal closes?",
      answer: [
        "The integration plan built during due diligence becomes the day-one playbook: which systems connect first, how users, data, and email move over, and which risks get fixed before the networks are joined. ITSco's engineering team can carry that plan through, and [managed IT services](/managed-it-services) can run the combined environment afterward.",
      ],
    },
  ],
  bookingUtm: 'it-due-diligence-ma-bottom',
}
