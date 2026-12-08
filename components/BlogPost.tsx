import HeroImage from '@/components/HeroImage'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import BookingCTA from '@/components/BookingCTA'
import CTAButton from '@/components/CTAButton'
import CalculatorCTAButton from '@/components/CalculatorCTAButton'
import { Fragment, type ReactNode } from 'react'
import ServiceCard from '@/components/ServiceCard'
import { FadeUp } from '@/components/ScrollAnimations'
import { type BlogPost as BlogPostMeta, relatedPosts } from '@/lib/blogPosts'
import { type ServiceCta, serviceCtaFor } from '@/lib/blogServiceCtas'

export type BlogBlock =
  | { type: 'h2' | 'h3' | 'p'; text: string }
  | { type: 'ul'; items: readonly string[] }
  | {
      type: 'table'
      headers: readonly string[]
      rows: readonly (readonly string[])[]
      caption?: string
    }
  | {
      type: 'callout'
      // Rendered as an inset accent box between paragraphs — used for the
      // mid-post CTA in longer posts. `text` supports the same inline
      // markdown (`[text](url)`, `**bold**`) as regular paragraphs.
      text: string
      cta?: { label: string; href: string }
    }

// Simple inline markdown parser. Supports:
//   [link text](/some/url)  → <a href="/some/url">link text</a>
//   **bold text**           → <strong>bold text</strong>
// External URLs (http/https) get target="_blank" + rel="noopener noreferrer".
// Anything not matching passes through as plain text.
function parseInline(text: string): React.ReactNode[] {
  const out: React.ReactNode[] = []
  const pattern = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g
  let last = 0
  let match: RegExpExecArray | null
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > last) out.push(text.slice(last, match.index))
    if (match[1] && match[2]) {
      const href = match[2]
      const external = /^https?:\/\//.test(href)
      out.push(
        <a
          key={`l-${match.index}`}
          href={href}
          className="text-itsco-red underline decoration-itsco-red/40 underline-offset-2 hover:decoration-itsco-red transition-colors"
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          {match[1]}
        </a>,
      )
    } else if (match[3]) {
      out.push(
        <strong key={`b-${match.index}`} className="font-semibold text-itsco-dark">
          {match[3]}
        </strong>,
      )
    }
    last = pattern.lastIndex
  }
  if (last < text.length) out.push(text.slice(last))
  return out
}

// Topic-relevant CTA keyed by category — links to the matching service hub.
const TOPIC_CTA: Record<string, { text: string; href: string; label: string }> = {
  Cybersecurity: {
    text: 'Concerned about your security posture?',
    href: '/cybersecurity',
    label: 'Explore Cybersecurity Services',
  },
  'Managed IT': {
    text: 'Ready for proactive, predictable IT?',
    href: '/managed-it-services',
    label: 'Explore Managed IT Services',
  },
  Cloud: {
    text: 'Planning a move to the cloud?',
    href: '/cloud-services',
    label: 'Explore Cloud Services',
  },
  'Business Insights': {
    text: 'Want to make IT a business advantage?',
    href: '/services',
    label: 'Explore Our Services',
  },
  AI: {
    text: 'Ready to make AI a measurable advantage?',
    href: '/ai-automation',
    label: 'Explore AI Services',
  },
}

function wordCount(article: readonly BlogBlock[]): number {
  let n = 0
  for (const block of article) {
    if (block.type === 'ul') {
      for (const item of block.items) n += item.trim().split(/\s+/).length
    } else if (block.type === 'table') {
      for (const h of block.headers) n += h.trim().split(/\s+/).length
      for (const row of block.rows)
        for (const cell of row) n += cell.trim().split(/\s+/).length
    } else {
      n += block.text.trim().split(/\s+/).length
    }
  }
  return n
}

export function blogJsonLd(post: BlogPostMeta, article: readonly BlogBlock[]) {
  const url = `https://www.itsco.com/blog/${post.slug}`
  const article_: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    image: `https://www.itsco.com${post.heroImage}`,
    articleSection: post.category,
    wordCount: wordCount(article),
    // Person author when the post declares one (Mike Savino etc.); falls
    // back to Organization for legacy posts without a named byline.
    author: post.author
      ? {
          '@type': 'Person',
          name: post.author.name,
          ...(post.author.title ? { jobTitle: post.author.title } : {}),
          affiliation: { '@type': 'Organization', name: 'ITSco' },
        }
      : { '@type': 'Organization', name: 'ITSco', url: 'https://www.itsco.com/' },
    publisher: {
      '@type': 'Organization',
      name: 'ITSco',
      logo: { '@type': 'ImageObject', url: 'https://www.itsco.com/images/itsco-logo.svg' },
    },
    mainEntityOfPage: url,
    url,
  }
  if (post.publishedDate) article_.datePublished = post.publishedDate
  if (post.modifiedDate) article_.dateModified = post.modifiedDate
  const schemas: Record<string, unknown>[] = [
    article_,
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.itsco.com/' },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.itsco.com/blog' },
        { '@type': 'ListItem', position: 3, name: post.title, item: url },
      ],
    },
  ]
  // Emit FAQPage schema when the post metadata includes a Q&A block so
  // the FAQ section becomes eligible for Google's rich result.
  if (post.faqs && post.faqs.length > 0) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: post.faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    })
  }
  return schemas
}

function Hero({ post }: { post: BlogPostMeta }) {
  return (
    <section className="relative h-[62vh] min-h-[440px] w-full overflow-hidden">
      <HeroImage
        src={post.heroImage}
        alt={post.title}
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/55 to-black/35" />
      <div className="absolute inset-0 flex items-end">
        <div className="w-full max-w-4xl mx-auto px-6 lg:px-12 pb-14 md:pb-16">
          <FadeUp>
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#F26340] mb-5">
              {post.category}
            </p>
          </FadeUp>
          <FadeUp delay={100}>
            <h1 className="text-4xl md:text-5xl lg:text-[3.25rem] font-extrabold text-white leading-[1.1] tracking-tight max-w-3xl">
              {post.title}
            </h1>
          </FadeUp>
          <FadeUp delay={200}>
            <p className="mt-5 text-sm font-semibold uppercase tracking-[0.1em] text-white/60">
              {post.author
                ? `By ${post.author.name}${post.author.title ? `, ${post.author.title}` : ''}`
                : 'By the ITSco Team'}
            </p>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}

// Where the mid-article box (calculator or service link) goes: before
// the section heading closest to ~45% of the way through, skipping headings
// that sit within 3 blocks of an existing callout so two boxes never stack.
function calculatorCalloutIndex(article: readonly BlogBlock[], levels: readonly string[] = ['h2']): number {
  const target = article.length * 0.45
  const callouts = article.flatMap((b, i) => (b.type === 'callout' ? [i] : []))
  const open = article
    .map((b, i) => (levels.includes(b.type) && i > 2 ? i : -1))
    .filter((i) => i > 0 && !callouts.some((c) => Math.abs(c - i) <= 3))
  // Prefer headings that don't continue a numbered list ("8. ..."), so the box
  // never splits a sequence of tips.
  const unnumbered = open.filter((i) => {
    const b = article[i]
    return !((b.type === 'h2' || b.type === 'h3') && /^\d+[.)]\s/.test(b.text) && !/^1[.)]\s/.test(b.text))
  })
  const candidates = unnumbered.length ? unnumbered : open
  if (candidates.length === 0) return Math.floor(article.length / 2)
  return candidates.reduce((best, i) => (Math.abs(i - target) < Math.abs(best - target) ? i : best))
}

// Service box placement. First choice: the same unnumbered heading rule as the
// calculator box, if it lands in the middle 30% to 70% of the post. Second: any
// h2/h3 near 45%, even inside a numbered list (an aside between tips reads
// fine). Last: a break between two paragraphs (raleigh-industries has one
// early h2 and long runs of paragraphs).
function serviceCalloutIndex(article: readonly BlogBlock[]): number {
  const n = article.length
  const target = n * 0.45
  const inRange = (i: number) => i >= n * 0.3 && i <= n * 0.7
  const nearest = (ids: number[]) =>
    ids.reduce((best, i) => (Math.abs(i - target) < Math.abs(best - target) ? i : best))
  const first = calculatorCalloutIndex(article, ['h2', 'h3'])
  if (inRange(first)) return first
  const headings = article.flatMap((b, i) => ((b.type === 'h2' || b.type === 'h3') && i > 2 ? [i] : []))
  if (headings.length && inRange(nearest(headings))) return nearest(headings)
  const breaks = article.flatMap((b, i) => (i > 2 && b.type === 'p' && article[i - 1].type === 'p' ? [i] : []))
  if (breaks.length && inRange(nearest(breaks))) return nearest(breaks)
  return first
}

function CalculatorCallout() {
  return (
    <div className="my-8 rounded-2xl border-l-4 border-itsco-red bg-itsco-card p-6 md:p-7 shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
      <p className="text-base md:text-lg text-itsco-dark leading-[1.7] mb-4">
        <strong>What would this cost for your team?</strong> The IT Investment Calculator turns your headcount, devices, and support needs into a monthly estimate in about two minutes.
      </p>
      <CalculatorCTAButton placement="blog-mid" className="px-6 py-3 rounded-xl text-sm" />
    </div>
  )
}

// Mid-article next step for posts with no calculator box and no CTA callout
// of their own: a link to the service the post is about (lib/blogServiceCtas).
function ServiceCallout({ cta }: { cta: ServiceCta }) {
  return (
    <div className="my-8 rounded-2xl border-l-4 border-itsco-red bg-itsco-card p-6 md:p-7 shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
      <p className="text-base md:text-lg text-itsco-dark leading-[1.7] mb-4">{cta.text}</p>
      <CTAButton href={cta.href} label={cta.label} className="px-6 py-3 rounded-xl text-sm" />
    </div>
  )
}

function hasOwnCtaCallout(article: readonly BlogBlock[]): boolean {
  return article.some((b) => b.type === 'callout' && !!b.cta)
}

function ArticleBody({
  article,
  midIndex,
  midCallout,
}: {
  article: readonly BlogBlock[]
  midIndex?: number
  midCallout?: ReactNode
}) {
  return (
    <section className="bg-itsco-paper">
      <div className="max-w-3xl mx-auto px-6 lg:px-12 py-16 md:py-20">
        {article.map((block, i) => {
          const el = (() => {
          if (block.type === 'h2') {
            return (
              <h2
                key={i}
                className="text-2xl md:text-3xl font-bold text-itsco-dark tracking-tight leading-snug mt-12 mb-4 first:mt-0"
              >
                {block.text}
              </h2>
            )
          }
          if (block.type === 'h3') {
            return (
              <h3
                key={i}
                className="text-lg md:text-xl font-semibold text-itsco-dark tracking-tight leading-snug mt-8 mb-3"
              >
                {block.text}
              </h3>
            )
          }
          if (block.type === 'ul') {
            return (
              <ul key={i} className="list-disc pl-6 marker:text-itsco-red space-y-2 mb-6">
                {block.items.map((item, j) => (
                  <li key={j} className="text-base md:text-lg text-itsco-body leading-relaxed pl-1">
                    {parseInline(item)}
                  </li>
                ))}
              </ul>
            )
          }
          if (block.type === 'table') {
            return (
              <div key={i} className="my-8 overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b-2 border-itsco-dark/10">
                      {block.headers.map((h, j) => (
                        <th
                          key={j}
                          className="py-3 pr-4 text-sm font-bold uppercase tracking-wider text-itsco-dark"
                        >
                          {parseInline(h)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, j) => (
                      <tr key={j} className="border-b border-itsco-dark/5">
                        {row.map((cell, k) => (
                          <td key={k} className="py-3 pr-4 text-base text-itsco-body leading-relaxed">
                            {parseInline(cell)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
                {block.caption && (
                  <p className="mt-2 text-sm text-itsco-body/70 italic">{parseInline(block.caption)}</p>
                )}
              </div>
            )
          }
          if (block.type === 'callout') {
            return (
              <div
                key={i}
                className="my-8 rounded-2xl border-l-4 border-itsco-red bg-itsco-card p-6 md:p-7 shadow-[0_2px_8px_rgba(0,0,0,0.04)]"
              >
                <p className="text-base md:text-lg text-itsco-dark leading-[1.7] mb-4">
                  {parseInline(block.text)}
                </p>
                {block.cta && (
                  <CTAButton
                    href={block.cta.href}
                    label={block.cta.label}
                    className="px-6 py-3 rounded-xl text-sm"
                  />
                )}
              </div>
            )
          }
          return (
            <p key={i} className="text-base md:text-lg text-itsco-body leading-[1.8] mb-5">
              {parseInline(block.text)}
            </p>
          )
          })()
          return i === midIndex && midCallout ? (
            <Fragment key={i}>
              {midCallout}
              {el}
            </Fragment>
          ) : (
            el
          )
        })}
      </div>
    </section>
  )
}

function CalculatorTopicCTA() {
  return (
    <section className="bg-itsco-blush">
      <div className="max-w-3xl mx-auto px-6 lg:px-12 pb-16 md:pb-20">
        <div className="bg-itsco-card border border-[#EBEBEB] rounded-2xl p-8 md:p-10 text-center shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
          <h2 className="text-2xl md:text-3xl font-bold text-itsco-dark tracking-tight mb-3">
            What should IT cost your business?
          </h2>
          <p className="text-base text-itsco-body leading-relaxed mb-6 max-w-xl mx-auto">
            Get a monthly estimate based on your team, devices, and security needs in about two minutes.
          </p>
          <CalculatorCTAButton placement="blog-end" className="px-8 py-4 rounded-xl text-base" />
        </div>
      </div>
    </section>
  )
}

function TopicCTA({ category }: { category: string }) {
  const cta = TOPIC_CTA[category] ?? TOPIC_CTA['Business Insights']
  return (
    <section className="bg-itsco-blush">
      <div className="max-w-3xl mx-auto px-6 lg:px-12 pb-16 md:pb-20">
        <div className="bg-itsco-card border border-[#EBEBEB] rounded-2xl p-8 md:p-10 text-center shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
          <h2 className="text-2xl md:text-3xl font-bold text-itsco-dark tracking-tight mb-6">
            {cta.text}
          </h2>
          <CTAButton href={cta.href} label={cta.label} className="px-8 py-4 rounded-xl text-base" />
        </div>
      </div>
    </section>
  )
}

function RelatedPosts({ slug }: { slug: string }) {
  const related = relatedPosts(slug, 3)
  if (related.length === 0) return null
  return (
    <section className="bg-itsco-paper">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20 md:py-28">
        <FadeUp>
          <h2 className="text-2xl md:text-3xl font-bold text-itsco-dark tracking-tight mb-10">
            More from the <span className="text-itsco-red">ITSco blog.</span>
          </h2>
        </FadeUp>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {related.map((p) => (
            <ServiceCard
              key={p.slug}
              slug="blog"
              title={p.title}
              description={p.excerpt}
              href={`/blog/${p.slug}`}
              image={p.heroImage}
              imageAlt={p.title}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default function BlogPost({
  post,
  article,
}: {
  post: BlogPostMeta
  article: readonly BlogBlock[]
}) {
  const jsonLd = blogJsonLd(post, article)
  return (
    <>
      {jsonLd.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <Nav />
      <main>
        <Hero post={post} />
        <ArticleBody
          article={article}
          midIndex={
            post.calculatorCta
              ? calculatorCalloutIndex(article)
              : hasOwnCtaCallout(article)
                ? undefined
                : serviceCalloutIndex(article)
          }
          midCallout={
            post.calculatorCta ? (
              <CalculatorCallout />
            ) : hasOwnCtaCallout(article) ? undefined : (
              <ServiceCallout cta={serviceCtaFor(post.slug, post.category)} />
            )
          }
        />
        {post.calculatorCta ? <CalculatorTopicCTA /> : <TopicCTA category={post.category} />}
        <BookingCTA utmSuffix={`blog-${post.slug}-bottom`} />
        <RelatedPosts slug={post.slug} />
      </main>
      <Footer />
    </>
  )
}
