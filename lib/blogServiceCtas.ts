// Mid-article "next step" for blog posts that have no calculator box and no
// call-to-action callout of their own. Points the reader at the service the
// post is about, so someone engaged halfway through has somewhere to go
// besides the booking banner at the very end. Added Dec 2026 after GA showed
// the most-read legacy posts producing no key events.
//
// Per-post entries win; otherwise the category default applies. Copy is
// matched to the reader of that post, not a generic sales line.

export interface ServiceCta {
  text: string
  label: string
  href: string
}

const NETWORK_SECURITY: ServiceCta = {
  text: 'Want an outside view of how well your network is protected? ITSco designs, monitors, and maintains network security for businesses across North Carolina.',
  label: 'Explore Network Security',
  href: '/network-security',
}

const CLOUD_MIGRATION: ServiceCta = {
  text: 'Planning a move to the cloud? ITSco plans and runs migrations so workloads land in the right place, on budget, without surprises after cutover.',
  label: 'Explore Cloud Migration',
  href: '/cloud-migration',
}

const REMOTE_SUPPORT: ServiceCta = {
  text: 'Need support that reaches every employee, wherever they work? ITSco provides remote IT support backed by 24/7 monitoring and on-site help when it matters.',
  label: 'Explore Remote IT Support',
  href: '/remote-it-support',
}

const MANAGED_IT: ServiceCta = {
  text: 'Weighing whether managed IT fits your company? See what ITSco covers, from help desk and monitoring to security and strategy, for one predictable monthly cost.',
  label: 'Explore Managed IT Services',
  href: '/managed-it-services',
}

const AI_READINESS: ServiceCta = {
  text: 'Not sure where AI fits in your business? An AI readiness assessment shows which opportunities are worth funding and what your data and systems need first.',
  label: 'Explore the AI Readiness Assessment',
  href: '/ai-readiness-assessment',
}

const BY_SLUG: Record<string, ServiceCta> = {
  'raleigh-industries': {
    text: 'Running a business in Raleigh? ITSco has supported Triangle companies since 1996, with a Raleigh office and engineers who know the local market.',
    label: 'Managed IT in Raleigh',
    href: '/managed-it-services-raleigh',
  },
  'durham-industries': {
    text: 'Running a business in Durham? ITSco has been headquartered in Durham since 1996, supporting companies across the Triangle with local engineers.',
    label: 'Managed IT in Durham',
    href: '/managed-it-services-durham',
  },
  'why-is-network-security-important': NETWORK_SECURITY,
  'types-of-network-security': NETWORK_SECURITY,
  'network-security-plan': NETWORK_SECURITY,
  'network-security-threats-and-vulnerabilities': NETWORK_SECURITY,
  'network-outsourcing': {
    text: 'Thinking about handing your network to a specialist? ITSco monitors, manages, and supports business networks so your team doesn’t have to.',
    label: 'Explore Managed Network Services',
    href: '/managed-network-services',
  },
  'cloud-migration-challenges': CLOUD_MIGRATION,
  'cloud-migration-strategy': CLOUD_MIGRATION,
  'cloud-migration-steps': CLOUD_MIGRATION,
  'what-is-cloud-security': {
    text: 'Moving data and apps to the cloud changes what needs protecting. ITSco secures cloud environments with the same rigor as on-premises systems.',
    label: 'Explore Cloud Cybersecurity',
    href: '/cloud-cybersecurity',
  },
  'cloud-security-threats': {
    text: 'Moving data and apps to the cloud changes what needs protecting. ITSco secures cloud environments with the same rigor as on-premises systems.',
    label: 'Explore Cloud Cybersecurity',
    href: '/cloud-cybersecurity',
  },
  'what-is-cyber-vandalism': {
    text: 'Want to know where your business is exposed before someone else finds out? A cyber risk assessment ranks your gaps by real business impact.',
    label: 'Explore Cyber Risk Assessment',
    href: '/cyber-risk-assessment',
  },
  'risks-of-byod': {
    text: 'Personal devices on your network need the same protection as company laptops. ITSco secures every endpoint your team uses to get work done.',
    label: 'Explore Endpoint Security',
    href: '/endpoint-security',
  },
  'cyber-security-work-from-home': {
    text: 'Personal devices on your network need the same protection as company laptops. ITSco secures every endpoint your team uses to get work done.',
    label: 'Explore Endpoint Security',
    href: '/endpoint-security',
  },
  'benefits-of-remote-it-support': REMOTE_SUPPORT,
  'best-remote-support-software-for-small-business': REMOTE_SUPPORT,
  'what-is-it-procurement': {
    text: 'Buying hardware and software without overpaying takes vendor leverage most companies don’t have. ITSco handles IT procurement from quote to deployment.',
    label: 'Explore IT Procurement',
    href: '/it-procurement',
  },
  'ultimate-it-strategic-planning-guide': {
    text: 'Ready to turn strategy into a plan? ITSco builds IT roadmaps tied to your business goals, with priorities, budgets, and timelines your leadership can act on.',
    label: 'Explore IT Roadmap Planning',
    href: '/it-roadmap-planning',
  },
  'infrastructure-outsource': MANAGED_IT,
  '6-reasons-healthcare-organizations-need-strong-it-network-services-now-more-than-ever': {
    text: 'Running IT for a healthcare practice means uptime and HIPAA at the same time. ITSco supports healthcare organizations across North Carolina.',
    label: 'Explore Healthcare IT',
    href: '/healthcare-managed-it-services',
  },
  '7-eye-opening-ai-trends-every-business-should-prepare-for-in-2025-and-beyond': AI_READINESS,
  'real-world-examples-of-how-ai-helps-businesses-compete': AI_READINESS,
  'the-black-box-is-dead-why-business-leaders-can-no-longer-sit-on-the-sidelines': AI_READINESS,
}

const BY_CATEGORY: Record<string, ServiceCta> = {
  Cybersecurity: {
    text: 'Want to know where your business is exposed? ITSco’s cybersecurity team assesses, monitors, and protects companies across North Carolina.',
    label: 'Explore Cybersecurity Services',
    href: '/cybersecurity',
  },
  'Managed IT': MANAGED_IT,
  Cloud: {
    text: 'Weighing your cloud options? ITSco designs, migrates, and manages cloud environments built around how your business actually runs.',
    label: 'Explore Cloud Services',
    href: '/cloud-services',
  },
  AI: AI_READINESS,
  'Business Insights': MANAGED_IT,
}

export function serviceCtaFor(slug: string, category: string): ServiceCta {
  return BY_SLUG[slug] ?? BY_CATEGORY[category] ?? MANAGED_IT
}
