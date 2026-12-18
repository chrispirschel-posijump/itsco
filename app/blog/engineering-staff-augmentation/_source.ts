// Post 14 (January to June 2027 sprint). Drafted December 2026 for
// February 1, 2027 publish. Targets `it staff augmentation services` and
// `it team augmentation` to lift /it-staff-augmentation. Covers ONGOING,
// part-time engineering ownership. Leaves the model comparison and short
// projects to /blog/staff-augmentation-vs-managed-services, which it links.
//
// Sources verified December 14, 2026:
//  - BLS OOH, computer network architects (the page also calls them network
//    engineers): $134,050 median, May 2025.
//  - BLS ECEC (2026 Q3, September 2026): benefits are 30.0% of total compensation.
//    $134,050 / 0.70 = ~$191,500. At 2 days a week (832 hours a year),
//    that is ~$230 per hour needed. At 2,080 hours, ~$92.
//
// VERIFIED December 16, 2026: BLS ECEC September 2026 (released Dec 16)
// still puts private industry benefits at 30.0% ($14.22 of $47.39 an hour).
// Figures unchanged. Next release: March 11, 2027.

import type { BlogBlock } from '@/components/BlogPost'

export const ARTICLE: readonly BlogBlock[] = [
  {
    type: 'p',
    text: "IT staff augmentation beats a full-time hire when your systems need senior engineering every month, but not every day. It's a common spot to be in. A large provider or integrator designed your environment, finished the project, and moved on. What they left behind is too complex for your help desk and too quiet to keep a senior engineer busy 40 hours a week. An embedded, part-time engineer fills that gap: the same person, on a regular schedule, responsible for keeping the environment healthy. This post covers what that work includes, how the cost compares with a hire, and when you should hire instead.",
  },

  { type: 'h2', text: 'What Happens After the Integrator Leaves' },
  {
    type: 'p',
    text: 'Integrators are paid to finish. The project closes, the documentation is handed over, and the team that understood your environment moves to its next client. For a while, nothing seems wrong. Then the small things start to add up:',
  },
  {
    type: 'ul',
    items: [
      '**Changes get risky.** Nobody is sure what a firewall rule or a server setting affects, so people avoid touching it.',
      '**Documentation goes stale.** It describes the system as it was on launch day, not as it is now.',
      '**Upgrades slip.** Software reaches the end of its support period because nobody owns the calendar.',
      "**Vendors point at each other.** When something breaks across two systems, there's no one on your side who can say where the fault is.",
    ],
  },
  {
    type: 'p',
    text: "None of these is an emergency on its own. Together, they turn a system you paid a lot for into one your team is afraid to change. The usual fix is to call the integrator back at project rates, and explain your own environment to someone new each time.",
  },

  { type: 'h2', text: 'What Ongoing Engineering Ownership Includes' },
  {
    type: 'p',
    text: "Most people think of [IT staff augmentation](/it-staff-augmentation) as extra hands for a deadline. It can also be a standing arrangement, where an engineer works inside your team on a set schedule for as long as you need them. The work falls into five areas:",
  },
  {
    type: 'ul',
    items: [
      '**Planned changes:** reviewing, testing, and making changes to servers, networks, and cloud systems, with a way to undo each one.',
      '**Documentation:** keeping diagrams, configurations, and recovery steps current, and storing them where you control them.',
      '**Escalations:** taking the problems your help desk can\'t solve, and finding the cause instead of restarting the server again.',
      '**Vendor management:** speaking to vendors engineer to engineer, so issues get resolved instead of passed around.',
      '**Lifecycle planning:** tracking what needs to be upgraded or replaced, and telling finance early enough to budget for it.',
    ],
  },
  {
    type: 'p',
    text: "Your team stays in charge. The engineer works in your tools and follows your priorities. If you'd rather hand over responsibility for IT as a whole, that's managed services, and our post on [staff augmentation vs. managed services](/blog/staff-augmentation-vs-managed-services) compares the two.",
  },

  { type: 'h2', text: 'What a Full-Time Engineer Really Costs' },
  {
    type: 'p',
    text: "The Bureau of Labor Statistics puts median pay for [computer network architects](https://www.bls.gov/ooh/computer-and-information-technology/computer-network-architects.htm), a group that includes network engineers, at $134,050 (May 2025). Benefits make up 30% of total compensation for private industry workers, according to the BLS [Employer Costs for Employee Compensation](https://www.bls.gov/news.release/ecec.nr0.htm) survey. That puts a hire at the median near $191,500 a year, before recruiting, training, and tools.",
  },
  {
    type: 'p',
    text: "That's a fair price if you have full-time work for them. The math changes when you don't. Spread over a full year, $191,500 is about $92 an hour. If you only need two days a week of senior engineering, the same salary works out to about $230 for each hour you actually needed. An outside engineer's hourly rate will be higher than an employee's, so that second number is the one to compare it with.",
  },
  {
    type: 'p',
    text: "In practice, the spare hours don't sit empty. They fill with password resets and laptop setups, and senior engineers rarely stay long in a job that has turned into help desk work.",
  },

  { type: 'h2', text: 'Three Ways to Cover the Work' },
  {
    type: 'table',
    headers: ['', 'Full-time engineer', 'Part-time embedded engineer', 'Project contractor'],
    rows: [
      ['Best for', 'Steady, daily engineering work', 'Complex systems that need regular attention', 'One defined piece of work'],
      ['Time commitment', '40 hours a week', 'A set schedule each week or month', 'Until the project ends'],
      ['Cost', 'About $191,500 a year with benefits', 'Sized to the hours you need', 'A project fee or hourly rate'],
      ['Knows your environment', 'Yes', 'Yes, and it builds over time', 'Only the part they worked on'],
      ['When they leave', 'You recruit again', 'The provider supplies another engineer', 'The knowledge often goes with them'],
      ['Main risk', 'Paying for hours you don\'t need', 'Choosing a provider that rotates people', 'Nobody owns the system afterward'],
    ],
    caption:
      'Full-time cost: BLS median pay for computer network architects ($134,050, May 2025), with benefits at 30% of total compensation. Your numbers will vary by market and specialty.',
  },
  {
    type: 'callout',
    text: '**Inherited a system nobody fully owns?** Book a free 30-minute call with Mike Savino. Bring a short description of what was built and who built it, and leave with a clear view of how much engineering time it needs.',
    cta: {
      label: 'Book a Free Consultation',
      href: 'https://calendly.com/msavino-itsco/30-minute-free-consultation-with-itsco?utm_source=blog&utm_medium=inline&utm_campaign=engineering-staff-augmentation-mid',
    },
  },

  { type: 'h2', text: 'When You Should Hire Instead' },
  {
    type: 'p',
    text: 'Staff augmentation is not always the right answer. A full-time hire makes more sense when:',
  },
  {
    type: 'ul',
    items: [
      '**The work is daily.** If you need a senior engineer four or five days a week, month after month, a hire is usually the better value.',
      '**The system is your product.** If customers pay for what the system does, the people who understand it best should work for you.',
      '**The job requires being on site all day.** Some plants and labs need someone in the building.',
      '**You have someone to lead them.** Engineers need direction, and a lone engineer reporting to a busy CFO often doesn\'t get it.',
    ],
  },
  {
    type: 'p',
    text: 'Many companies start part time and hire later. A year of tracked hours gives you evidence for the job description, and the current documentation makes the new hire useful much sooner.',
  },

  { type: 'h2', text: 'What the First 30 Days Should Look Like' },
  {
    type: 'ul',
    items: [
      '**Week 1: access and inventory.** List every system, who has administrator access, and which vendor contracts are active.',
      '**Week 2: documentation check.** Compare what the integrator left with what is actually running, and record the differences.',
      '**Week 3: risk list.** Rank what could cause an outage or a security problem, starting with unsupported software and untested backups.',
      '**Week 4: plan and schedule.** Agree on the regular hours, the first quarter of work, and who approves changes.',
    ],
  },
  {
    type: 'p',
    text: "One more thing to settle early: don't trade dependence on an integrator for dependence on one engineer. Before you sign, ask who covers vacations, where the documentation lives, and who owns the administrator accounts. The right answers are a named backup, your systems, and you.",
  },

  { type: 'h2', text: 'How to Decide' },
  {
    type: 'p',
    text: "Start with hours, not job titles. List the engineering work your environment needed over the past six months, including the work that was put off. If it adds up to a few days a month or a couple of days a week, part-time engineering will probably serve you better than a hire. If it fills every week, start recruiting. To see how the rest of your IT spending compares, try the [IT investment calculator](/it-investment-calculator).",
  },
]
