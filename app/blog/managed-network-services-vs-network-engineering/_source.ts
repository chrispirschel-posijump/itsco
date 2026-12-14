// Post 16 (January to June 2027 sprint). Drafted December 2026 for March 1,
// 2027 publish. Targets `managed network services` and `network engineering
// services` to lift both service pages. Leaves when to outsource and how to
// evaluate providers to /blog/network-outsourcing, which it links.
// No outside statistics, so nothing to re-verify before publish.

import type { BlogBlock } from '@/components/BlogPost'

export const ARTICLE: readonly BlogBlock[] = [
  {
    type: 'p',
    text: "Managed network services keep your network running. Network engineering changes it. The first is an ongoing service: monitoring, maintenance, updates, and support, usually for a monthly fee. The second is a project: designing, building, or rebuilding the network, with a start, a finish, and something to show for it. Growing companies often buy one when they need the other, then wonder why the problem came back. This post explains what each includes, how to tell which one you need, and what order to do them in if you need both.",
  },

  { type: 'h2', text: 'The Two Services Side by Side' },
  {
    type: 'table',
    headers: ['', 'Managed network services', 'Network engineering'],
    rows: [
      ['Purpose', 'Keep the network healthy', 'Design, build, or improve the network'],
      ['Timing', 'Ongoing', 'A project with an end date'],
      ['How you pay', 'Usually a recurring monthly fee', 'Usually a fixed price or hourly rate for a defined scope'],
      ['What you get', 'Monitoring, updates, support, and regular reports', 'A design, a working network, and documentation'],
      ['Who is accountable', 'The provider, against agreed service levels', 'The engineering team, until you accept the finished work'],
      ['The question it answers', 'Is our network working today?', 'Is this still the right network for us?'],
    ],
  },

  { type: 'h2', text: 'What Managed Network Services Include' },
  {
    type: 'p',
    text: '[Managed network services](/managed-network-services) cover the work that has to happen every week, whether or not anyone notices:',
  },
  {
    type: 'ul',
    items: [
      '**Monitoring** of switches, firewalls, wireless, and internet connections, so problems are found before employees report them.',
      '**Maintenance,** including firmware updates, security patches, and configuration backups.',
      '**Troubleshooting and support** when something slows down or stops, including calls to your internet provider.',
      '**Reporting** on uptime, capacity, and equipment that is nearing the end of its life.',
    ],
  },
  {
    type: 'p',
    text: "What it usually doesn't include is a redesign. A provider can watch an undersized network around the clock, and it will still be undersized.",
  },

  { type: 'h2', text: 'What Network Engineering Includes' },
  {
    type: 'p',
    text: '[Network engineering](/network-engineering) is the design and construction work. An engineer starts with what the business needs, such as locations, people, applications, and security requirements, and works back to the equipment and connections. Typical projects include:',
  },
  {
    type: 'ul',
    items: [
      'Designing the network for a new office, plant, or warehouse',
      'Replacing aging switches, firewalls, or wireless equipment',
      'Connecting several locations, or linking offices to cloud systems',
      'Separating sensitive systems from the rest of the network',
      'Finding and fixing the cause of slowdowns that support tickets never solve',
    ],
  },
  {
    type: 'p',
    text: "What it usually doesn't include is looking after the network once it's live. If nobody takes that on, a well-designed network slowly drifts from its design.",
  },

  { type: 'h2', text: 'Signs You Need a Network Project' },
  {
    type: 'ul',
    items: [
      '**Something is changing.** A move, a new location, an acquisition, or a jump in headcount all ask more of the network than it was built for.',
      '**The same problem keeps coming back.** If one area is slow every week and each fix is temporary, the design is the likely cause.',
      '**Your equipment is out of support.** Once the manufacturer stops releasing security updates, maintenance can\'t make it safe.',
      '**Nobody can explain the layout.** If there is no accurate diagram, an assessment is the right first step.',
    ],
  },

  { type: 'h2', text: 'Signs You Need Ongoing Management' },
  {
    type: 'ul',
    items: [
      '**Your employees are the monitoring system.** IT hears about outages from the people who can\'t work.',
      '**One person knows everything.** If they leave or take a vacation, so does your network knowledge.',
      '**Updates happen when someone remembers.** Firewalls and switches need regular patching, the same as laptops.',
      '**Your IT team is always reacting.** Network problems keep pushing aside the projects the business is waiting on.',
    ],
  },
  {
    type: 'callout',
    text: '**Not sure if you need a project, a partner, or both?** Tell Mike Savino what your network is doing, and what your business is planning. A free 30-minute call is usually enough to point you in the right direction.',
    cta: {
      label: 'Book a Free Consultation',
      href: 'https://calendly.com/msavino-itsco/30-minute-free-consultation-with-itsco?utm_source=blog&utm_medium=inline&utm_campaign=managed-network-vs-engineering-mid',
    },
  },

  { type: 'h2', text: 'When You Need Both, and Which Comes First' },
  {
    type: 'p',
    text: 'Many growing companies need both over time. The order depends on the state of the network today:',
  },
  {
    type: 'ul',
    items: [
      '**The network is sound, but nobody is watching it.** Start with management. A few months of monitoring will show whether a project is needed, and where.',
      '**The network is failing or out of support.** Start with engineering. Paying a monthly fee to maintain equipment that needs replacing only delays the cost.',
      "**You don't know which.** Start with a short assessment. It should tell you what you have, what is at risk, and what can wait.",
      '**A move or new location has a date.** Start engineering early, and have management begin the day the site opens.',
    ],
  },
  {
    type: 'p',
    text: "For finance, the two also behave differently. A project is a one-time cost you can plan for, while management is a predictable monthly expense. Budget for them separately, so a project doesn't hide inside a monthly fee. The [IT investment calculator](/it-investment-calculator) can help you see where your overall IT spending stands.",
  },

  { type: 'h2', text: 'What a Good Handoff Includes' },
  {
    type: 'p',
    text: 'The riskiest moment is the gap between the project ending and management starting, especially when two companies are involved. Before you accept a finished network, ask for:',
  },
  {
    type: 'ul',
    items: [
      'Current diagrams that show what was actually installed, not only what was planned',
      'Administrator access to every device, held by your company',
      'Saved copies of every configuration',
      'Warranty, license, and support renewal dates in one list',
      'A named person responsible for the network from the next day on',
    ],
  },
  {
    type: 'p',
    text: "One provider doing both jobs makes this simpler, because the team supporting the network knows why it was built that way. Two providers can work well too, as long as the handoff is written down and somebody owns it.",
  },

  { type: 'h2', text: 'How to Decide' },
  {
    type: 'p',
    text: 'Ask one question: is the network wrong, or is it unattended? If it no longer fits the business, you need engineering. If it fits but nobody is looking after it, you need management. If the honest answer is both, fix the design first, then keep it that way. When you are ready to compare providers, our guide to [network outsourcing](/blog/network-outsourcing) covers what to ask and which warning signs to watch for.',
  },
]
