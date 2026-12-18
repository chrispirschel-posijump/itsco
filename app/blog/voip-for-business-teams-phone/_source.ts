// Post 23 (January to June 2027 sprint). Drafted December 2026 for June 7,
// 2027 publish. Targets `voip for business` and `teams phone system` to lift
// /voip-unified-communications and /microsoft-teams-services. ITSco sets up
// both Teams Phone and other VoIP systems (confirmed December 14, 2026).
//
// Sources verified December 14, 2026:
//  - Microsoft Learn, "PSTN connectivity options": Calling Plan, Operator
//    Connect, Teams Phone Mobile, Direct Routing; Teams Phone license needed.
//  - FCC press release DOC-420132A1 (March 26, 2026) and Federal Register
//    2026-20192: easier copper retirement. Customer notice still required.
//  - 47 CFR 9.15 and 9.16 (Cornell LII): direct 911 dialing, notification,
//    and dispatchable location; systems after February 16, 2020.
// No Microsoft prices are stated: its pricing pages could not be read.

import type { BlogBlock } from '@/components/BlogPost'

export const ARTICLE: readonly BlogBlock[] = [
  {
    type: 'p',
    text: "VoIP for business means your phone calls travel over the internet instead of traditional phone lines. Teams Phone is one kind of VoIP, built into Microsoft Teams. If your company already works in Teams all day and your calling needs are simple, it's often the right choice. If you run a busy front desk, a call center, or a lot of special equipment, a dedicated VoIP system may fit better. This post covers how to decide, what you'll pay for, and what people forget when they switch.",
  },

  { type: 'h2', text: 'Teams Phone and Dedicated VoIP Side by Side' },
  {
    type: 'table',
    headers: ['', 'Teams Phone', 'Dedicated VoIP system'],
    rows: [
      ['Best for', 'Companies that already use Teams every day', 'Companies where the phone is the front door'],
      ['Where you take calls', 'In Teams, on a computer, mobile app, or desk phone', "In the provider's app, or on a desk phone"],
      ['Menus and call queues', 'Included, and enough for many offices', 'Often deeper, with more reporting'],
      ['Call center features', 'Usually an added product', 'Often available from the same provider'],
      ['Who manages it', 'Whoever runs your Microsoft 365', 'The phone provider, with your IT team'],
      ['Main thing to watch', 'A Microsoft outage can affect chat, meetings, and phones together', 'One more app, vendor, and bill'],
    ],
    caption: 'Features vary by provider and plan. Ask for a demonstration of the ones you rely on.',
  },

  { type: 'h2', text: 'When Teams Phone Is the Right Choice' },
  {
    type: 'ul',
    items: [
      'Your employees already chat and meet in Teams',
      'Most calls go to a person, a small group, or a simple menu',
      'People work from several places and want one number that follows them',
      'You want fewer vendors and fewer apps',
    ],
  },
  {
    type: 'p',
    text: "The biggest benefit is simplicity. There's one app to learn and one place to manage people. When someone joins or leaves, their phone is set up or shut off along with everything else. Our [Microsoft Teams services](/microsoft-teams-services) page explains how we set it up.",
  },

  { type: 'h2', text: 'When a Dedicated System Fits Better' },
  {
    type: 'ul',
    items: [
      'Calls are how you make money, such as scheduling, sales, or support lines',
      'You need detailed call reports, recording rules, or live coaching',
      'A receptionist handles dozens of calls an hour',
      'Your phones must connect to a customer database or industry software that Teams does not support',
      "Your company doesn't use Microsoft 365",
    ],
  },
  {
    type: 'p',
    text: 'You can also use both. Some companies put the office on Teams Phone and give a separate system to the team that answers customers all day. ITSco sets up both kinds, so our [VoIP and unified communications](/voip-unified-communications) work starts with how you use the phone.',
  },

  { type: 'h2', text: 'Who Connects Your Calls' },
  {
    type: 'p',
    text: 'Teams Phone needs a connection to the outside phone network. [Microsoft lists four options](https://learn.microsoft.com/en-us/microsoftteams/pstn-connectivity), and you can use more than one:',
  },
  {
    type: 'table',
    headers: ['Option', 'What it means', 'Good fit'],
    rows: [
      ['Calling Plan', 'Microsoft is your phone company', 'You want the simplest setup'],
      ['Operator Connect', 'An approved phone company provides the service, and you manage it in Teams', 'You want to choose your carrier'],
      ['Teams Phone Mobile', 'An approved mobile carrier ties Teams to a cell number', 'Your people work mostly from cell phones'],
      ['Direct Routing', 'You connect nearly any carrier using special equipment', 'You have complex needs or older systems to keep'],
    ],
  },

  { type: 'h2', text: "What You'll Pay For" },
  {
    type: 'p',
    text: 'Phone quotes are hard to compare because each one leaves something out. Ask every provider to price all five of these:',
  },
  {
    type: 'ul',
    items: [
      '**Licenses.** Teams Phone needs a phone license on top of your Microsoft plan. Other systems charge per user.',
      '**Calling.** This might be a bundle of minutes, a rate per minute, or a carrier contract.',
      '**Phones and headsets.** Many people only need a headset. Front desks and shared spaces usually need a phone.',
      '**Setup.** This covers moving numbers, building menus, and training people.',
      '**Network upgrades.** Calls suffer first on a weak network, so test yours before you sign.',
    ],
  },
  {
    type: 'p',
    text: 'Then subtract what goes away: old phone lines, maintenance contracts, and the conference service nobody uses. If you want to see how this fits into your wider IT spending, try our [IT investment calculator](/it-investment-calculator).',
  },

  { type: 'h2', text: 'The Lines Everyone Forgets' },
  {
    type: 'p',
    text: "Desk phones are the easy part. Before you cancel anything, find every line that isn't attached to a person:",
  },
  {
    type: 'ul',
    items: [
      'Fire and security alarms',
      'Elevator emergency phones',
      'Fax machines',
      'Door entry systems and gates',
      'Credit card terminals and postage machines',
    ],
  },
  {
    type: 'p',
    text: 'Some of these have safety rules of their own, so talk with your alarm and elevator companies before you change them. Compare your phone bill with what is plugged in, line by line. You may also find lines you have been paying for and no longer need.',
  },
  {
    type: 'p',
    text: "This matters even if you aren't ready to switch. In March 2026, the [Federal Communications Commission](https://docs.fcc.gov/public/attachments/DOC-420132A1.txt) approved rules that make it easier for phone companies to retire old copper lines. Your carrier still has to send a notice before it ends your service, so make sure someone reads the mail that comes with the phone bill.",
  },
  {
    type: 'callout',
    text: "**Not sure which system fits?** Book a free 30-minute call with Mike Savino. Bring a recent phone bill, and you'll talk through how you use the phone, what you could drop, and which option makes sense.",
    cta: {
      label: 'Book a Free Consultation',
      href: 'https://calendly.com/msavino-itsco/30-minute-free-consultation-with-itsco?utm_source=blog&utm_medium=inline&utm_campaign=voip-for-business-mid',
    },
  },

  { type: 'h2', text: 'The 911 Rules for Office Phones' },
  {
    type: 'p',
    text: '[Federal rules](https://www.law.cornell.edu/cfr/text/47/9.16) set three requirements for office phone systems. They cover systems made, sold, leased, or installed after February 16, 2020, and they apply to whoever installs, manages, or operates the system:',
  },
  {
    type: 'ul',
    items: [
      '**Direct dialing.** Anyone can dial 911 without dialing 9 first.',
      '**Notification.** A 911 call alerts someone, such as the front desk or security, if your system can do that without an upgrade.',
      '**Location.** The call tells emergency services where the caller is, with enough detail to find them. That can include a floor or room.',
    ],
  },
  {
    type: 'p',
    text: "Remote work makes the last one harder, because a laptop can be anywhere. Ask your provider how the system knows where someone is sitting, and what employees need to update when they move. Then test it. Arrange the test with your provider and your local 911 center first, so you don't tie up an emergency line.",
  },

  { type: 'h2', text: 'How to Switch Without Losing Calls' },
  {
    type: 'ul',
    items: [
      '**List everything.** Write down every number, line, menu, and after-hours rule.',
      '**Test the network.** Check it at the busiest time of day.',
      '**Start with a small group.** Let one department use the new system for two weeks.',
      "**Move the numbers.** Don't cancel your old service first. Canceling early can cost you the number.",
      '**Plan for an outage.** Decide where calls go if the internet is down. Cell phones are the usual answer.',
      '**Then cancel the old lines.** Check the next two bills to make sure they are gone.',
    ],
  },
  {
    type: 'p',
    text: 'Start with how your customers reach you, and the choice usually becomes clear. If the phone is one of many ways your team works together, put it in Teams. If it is the way customers do business with you, give it a system built for that.',
  },
]
