'use client'

import Link from 'next/link'
import { useState } from 'react'

// Content mirrors the "Calculator Basis of Estimate" reference page. Every
// figure here must match ../pricing.ts.

type Kind = 'sourced' | 'assumed'
type Filter = 'all' | Kind

const RATE_ROWS: readonly [string, string, string][] = [
  ['Helpdesk staffing', '$95 / unit / mo', 'One unit per three knowledge users'],
  ['Systems administration', '$125 / hr', 'One hour per ten computing devices per month, rounded up. Capped at 100 hours, which covers 1,000 computing devices.'],
  ['Portal & ticketing', '$450 / mo', 'Flat, per customer account'],
  ['Device monitoring', '$10 / device / mo', 'Per PC or laptop'],
  ['Server management', '$210 / server / mo', 'Each VM counts separately'],
  ['Network monitoring', '$50 / device / mo', 'Per firewall or switch'],
  ['Add-ons', 'per seat / device', 'Endpoint protection, SIEM, backup, security training, email security, MFA, and DNS security, each priced individually and shown in the selector'],
]

const LABOR_ROWS: readonly [string, string, string][] = [
  ['Professional Services', '$63.25', 'Professional and business services'],
  ['Legal', '$63.25', 'Professional and business services (proxy)'],
  ['Government / Defense', '$63.25', 'Professional and business services (private contractors)'],
  ['Financial Services', '$68.64', 'Financial activities'],
  ['Real Estate', '$68.64', 'Financial activities (BLS groups them together)'],
  ['Healthcare', '$54.83', 'Education and health services'],
  ['Construction', '$52.73', 'Construction'],
  ['Manufacturing', '$49.35', 'Manufacturing'],
  ['Non-Profit', '$46.89', 'All private industry (no BLS non-profit category exists)'],
  ['Other', '$46.89', 'All private industry'],
]

const HOURS_ROWS: readonly [string, string, string, string, boolean?][] = [
  ['Nothing formal', '36', '24', 'No monitoring; failures found by users'],
  ['Break-fix', '20', '18', 'Reactive only; no preventive maintenance'],
  ['In-house team', '10', '12', 'Coverage gaps, single points of failure'],
  ['Hybrid', '8', '10', 'Partial coverage'],
  ['Existing MSP', '6', '7', 'Already monitored'],
  ['Managed baseline', '4', '4', 'What remains under full management', true],
]

const FILTERS: readonly { value: Filter; label: string }[] = [
  { value: 'all', label: 'Everything' },
  { value: 'sourced', label: 'Sourced only' },
  { value: 'assumed', label: 'Assumptions only' },
]

export default function BasisOfEstimate() {
  const [filter, setFilter] = useState<Filter>('all')

  // Rate-card rows are neither sourced nor assumed, so they dim under either filter.
  const dim = (kind: Kind | 'rate') => (filter !== 'all' && filter !== kind ? 'dim' : '')

  const shown =
    filter === 'sourced' ? LABOR_ROWS.length : filter === 'assumed' ? HOURS_ROWS.length : 0
  const note =
    filter === 'all'
      ? 'Showing every figure'
      : filter === 'sourced'
        ? `${shown} figures traceable to a published source`
        : `${shown} figures that are ITSco’s own judgment`

  return (
    <div className="wrap">
      <header className="masthead">
        <p className="kicker">ITSco · Internal reference</p>
        <h1>Basis of Estimate</h1>
        <p className="standfirst">
          Every figure the IT Investment Calculator shows a prospect, where it comes from, and whether
          it is published research or ITSco’s own judgment.
        </p>
        <div className="facts">
          <span>Rates current as of <b>October 2026</b></span>
          <span>Reviewed <b>quarterly</b></span>
          <span>Next review <b>January 2027</b></span>
        </div>
      </header>

      <div className="premise">
        <p>
          This is the working reference behind the calculator. If a prospect questions a number on a
          call, the answer is in here, along with an honest statement of which figures are sourced and
          which are ITSco’s own assumptions.
        </p>
        <p>
          The master copy lives in the codebase beside the pricing file, so the two cannot drift apart.{' '}
          <strong>Change a number there, change its entry here.</strong>
        </p>
      </div>

      <div className="legend">
        <span className="legend-label">Filter</span>
        {FILTERS.map((f) => (
          <button
            key={f.value}
            type="button"
            className="filter"
            aria-pressed={filter === f.value}
            onClick={() => setFilter(f.value)}
          >
            {f.label}
          </button>
        ))}
        <span className="filter-note" aria-live="polite">{note}</span>
      </div>

      {/* 01 */}
      <section id="rates">
        <div className="sec-head"><span className="sec-num">01</span><h2>What ITSco charges</h2></div>
        <p className="sec-intro">
          These are not estimates. They are the rate card, supplied by Zack, and they need no external
          substantiation, only a date, because they change. That is why the page says “standard rates as
          of October 2026” rather than “actual pricing.”
        </p>
        <div className="scroller">
          <table>
            <thead><tr><th>Line</th><th>Rate</th><th>Basis</th></tr></thead>
            <tbody>
              {RATE_ROWS.map(([line, rate, basis]) => (
                <tr key={line} className={dim('rate')}>
                  <td className="const">{line}</td>
                  <td className="val">{rate}</td>
                  <td className="note">{basis}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          <strong>Mobile devices are captured but not priced.</strong> They tell ITSco the shape of the
          environment; they carry no monitoring, endpoint, or sys admin charge. If that should change, it
          needs an MDM line item rather than folding into an existing ratio.
        </p>
      </section>

      {/* 02 */}
      <section id="labor">
        <div className="sec-head">
          <span className="sec-num">02</span>
          <h2>Labor cost <span className="tag tag-sourced">Sourced</span></h2>
        </div>
        <p className="sec-intro">
          This drives both savings figures. We use <strong>total compensation per hour worked</strong>{' '}
          rather than wages. That figure already carries benefits, insurance, and legally required
          contributions, which makes it what an idle hour genuinely costs an employer.
        </p>
        <div className="source">
          <p>
            <strong>U.S. Bureau of Labor Statistics</strong>, Employer Costs for Employee Compensation,
            June 2026, Table 5, private industry workers.
          </p>
          <p>
            <a href="https://www.bls.gov/news.release/ecec.t05.htm" target="_blank" rel="noopener noreferrer">
              bls.gov/news.release/ecec.t05.htm
            </a>{' '}
            · All-private-industry average: <strong>$46.89</strong>
          </p>
        </div>
        <div className="scroller">
          <table>
            <thead><tr><th>Calculator industry</th><th>Rate</th><th>BLS category used</th></tr></thead>
            <tbody>
              {LABOR_ROWS.map(([industry, rate, category]) => (
                <tr key={industry} className={dim('sourced')}>
                  <td>{industry}</td>
                  <td className="val">{rate}</td>
                  <td className="note">{category}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          <strong>Four rows are proxies</strong>, because BLS publishes by major industry group rather
          than by the verticals ITSco sells into. Legal and defense inherit professional services. Real
          estate inherits financial activities, which runs high for the sector’s clerical roles.
          Non-profit has no category at all and takes the all-industry average.
        </p>

        <h3>The in-house hire comparison</h3>
        <div className="source">
          <p>
            <strong>BLS Occupational Outlook Handbook</strong>, Network and Computer Systems
            Administrators, median annual wage <strong>$99,130</strong> (May 2025), loaded using the BLS
            finding that wages are 70.0% of total compensation.
          </p>
        </div>
        <div className="formula">$99,130 ÷ 0.70  =  $141,614 fully loaded</div>
        <p>
          Covers wages, benefits, and required contributions. Excludes tooling, training, recruitment,
          and cover during absence, so it is a conservative floor rather than a true all-in figure.
        </p>

        <h3>Staffing ratio <span className="tag tag-assumed">Assumption</span></h3>
        <div className={`source is-assumed ${dim('assumed')}`}>
          <p>
            <strong>One IT person per 75 users.</strong> The common SMB rule of thumb, which ranges from
            50 to 100. No authoritative source exists. It drives only the “a company your size typically
            staffs N” note, never a dollar figure.
          </p>
        </div>
      </section>

      {/* 03 */}
      <section id="savings">
        <div className="sec-head">
          <span className="sec-num">03</span>
          <h2>Time recovered <span className="tag tag-assumed">Assumptions</span></h2>
        </div>
        <p className="sec-intro">
          <strong>None of these figures are sourced, and they must never be presented as research.</strong>{' '}
          They are ITSco’s reasoned assumptions about how much time a company loses under each support
          model. They are applied to the BLS rates above, so the price of an hour is defensible even where
          the number of hours is judgment.
        </p>
        <p>
          Published research covers the cost of a downtime hour. It does not break hours of downtime down
          by support model at this granularity. No citable source exists, and we did not invent one.
        </p>
        <div className="scroller">
          <table>
            <thead>
              <tr><th>Current model</th><th>Downtime hrs</th><th>Productivity hrs</th><th>Reasoning</th></tr>
            </thead>
            <tbody>
              {HOURS_ROWS.map(([model, downtime, productivity, reasoning, bold]) => (
                <tr key={model} className={dim('assumed')}>
                  <td>{bold ? <strong>{model}</strong> : model}</td>
                  <td className="val">{downtime}</td>
                  <td className="val">{productivity}</td>
                  <td className="note">{reasoning}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Break-fix nets <strong>14 productivity hours per person per year</strong>, roughly seventeen
          minutes a week. Deliberately conservative; most prospects say it is low.
        </p>

        <h3>Outage participation factor: 0.35 <span className="tag tag-assumed">Assumption</span></h3>
        <div className={`source is-assumed ${dim('assumed')}`}>
          <p>
            The share of staff genuinely unable to work during a typical incident. Most outages are
            partial (one system, one site, one team), so charging every employee for the full outage
            window would overstate the loss badly.
          </p>
        </div>
      </section>

      {/* 04 */}
      <section id="exposure">
        <div className="sec-head"><span className="sec-num">04</span><h2>Incident exposure</h2></div>
        <p className="sec-intro">
          The third panel shows what a security incident could cost, rather than what ITSco would save
          you. Two published claim figures, plus one scenario costed with the same BLS labor rate the
          savings panel uses.
        </p>

        <h3>Average cyber claim: $79,000 <span className="tag tag-sourced">Sourced</span></h3>
        <div className={`source ${dim('sourced')}`}>
          <p>
            <strong>Coalition, 2026 Cyber Claims Report.</strong> Average claim severity for businesses
            under $25M revenue, from more than 100,000 policyholders across five countries. Same report:
            sub-$25M claims frequency 1.21%.
          </p>
        </div>

        <h3>61% from ransomware or email compromise <span className="tag tag-sourced">Sourced</span></h3>
        <div className={`source ${dim('sourced')}`}>
          <p>
            <strong>NetDiligence, 2026 Cyber Claims Study</strong>, 10,309 claims from incidents between
            2021 and 2025. Ransomware and business email compromise made nearly 61% of SME claims in 2025.
            SMEs are 97% of all claims in the dataset.
          </p>
        </div>

        <h3>The one-week scenario <span className="tag tag-assumed">Mixed</span></h3>
        <div className="formula">users × 40 hours × industry loaded hourly rate</div>
        <div className={`source is-assumed ${dim('assumed')}`}>
          <p>
            The labor rate is sourced. <strong>The week is not.</strong> It is an illustration, which is
            why the page states it conditionally: “if an incident took you offline for a week.” Recovery
            times vary widely, and the figure excludes recovery fees, legal costs, and lost revenue, which
            makes it conservative.
          </p>
          <p>
            <strong>Do not restate the week as a typical recovery time.</strong> The conditional framing is
            what keeps it defensible.
          </p>
        </div>
      </section>

      {/* 05 */}
      <section id="presentation">
        <div className="sec-head"><span className="sec-num">05</span><h2>How the price is shown</h2></div>
        <p className="sec-intro">
          A <strong>range of ±10%</strong>, rounded to the nearest $50, because final scope is set after
          discovery. Underneath it, a plain list of what’s included: no quantities, no rates, no per-line
          prices, and no total.
        </p>
        <p>
          <strong>Per-user-per-month is shown</strong>, since that is how prospects compare providers.{' '}
          <strong>Add-on prices stay visible in the selector.</strong> They are how the range responds when
          someone toggles one, and removing them would make the tool feel broken.
        </p>
        <p>Every figure still reaches the sales team in the submission email, so nothing is lost internally.</p>
      </section>

      {/* 06 */}
      <section id="excluded">
        <div className="sec-head"><span className="sec-num">06</span><h2>What the estimate leaves out</h2></div>
        <p className="sec-intro">Worth knowing before a call, because these are the gaps a prospect may ask about.</p>
        <ul>
          <li><strong>One-time onboarding and project fees.</strong> Not included at any point.</li>
          <li>
            <strong>Microsoft 365 and productivity licensing.</strong> Most companies buy this separately,
            and pricing is public.
          </li>
          <li>
            <strong>Other third-party licensing</strong> beyond the add-ons shown, handled case by case.
          </li>
          <li>
            <strong>Taxes, hardware, travel, after-hours work, and remediation</strong> of pre-existing
            problems.
          </li>
          <li><strong>Contract-term discounts.</strong></li>
          <li>
            <strong>A dollar figure for security risk avoided.</strong> Deliberate. Breach-cost research
            measures organizations that were breached and skews heavily toward enterprises, so applying it
            to a 50-person company produces a number with no defensible basis. Security shows as exposure
            instead (see section 04).
          </li>
        </ul>
      </section>

      {/* 07 */}
      <section id="changes">
        <div className="sec-head"><span className="sec-num">07</span><h2>Changes since launch</h2></div>
        <p className="sec-intro">
          Every change to a rate, an assumption, or a source gets logged here from launch forward, so
          anyone reading can tell whether what they are looking at is current.
        </p>
        <div className="source">
          <p>No changes yet. Launched October 2026 with the figures above.</p>
        </div>
      </section>

      {/* 08 */}
      <section id="review">
        <div className="sec-head"><span className="sec-num">08</span><h2>Quarterly review</h2></div>
        <p className="sec-intro">Work through this each quarter, or on any change to a rate.</p>
        <ul className="checklist">
          <li>Confirm the rate card with Zack; update the “rates as of” date on the page</li>
          <li>Pull the current BLS compensation release; update the industry rates if they have moved</li>
          <li>Pull the current BLS sysadmin median; recompute the in-house hire figure</li>
          <li>Pull the current Coalition and NetDiligence claims studies; update claim severity and the ransomware share</li>
          <li>Confirm mobile devices are still intentionally unpriced, or add an MDM line item</li>
          <li>Confirm no assumption has quietly been promoted into a sourced claim</li>
          <li>Confirm the page cites only sources that drive a number on screen</li>
        </ul>
      </section>

      <div className="doc-footer">
        <p>
          <strong>ITSco · Basis of Estimate</strong>, companion to the{' '}
          <Link href="/it-investment-calculator">IT Investment Calculator</Link>. Internal reference, not for
          clients.
        </p>
        <p>Prepared by Certainly. Rates supplied by Zack Beckham.</p>
      </div>
    </div>
  )
}
