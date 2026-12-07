import type { Metadata } from 'next'
import { Source_Serif_4 } from 'next/font/google'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import BasisOfEstimate from './BasisOfEstimate'
import styles from './basis.module.css'

// Hidden reference page: reachable by URL only. Noindexed, excluded from
// app/sitemap.ts, and linked from nowhere on the site. It is the readable
// companion to ../pricing.ts (the numbers) and ../BASIS_OF_ESTIMATE.md (the
// working notes). Change a constant in pricing.ts, change its entry here in
// the same commit.

const sourceSerif = Source_Serif_4({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-source-serif',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Calculator Basis of Estimate',
  description:
    'Where every figure in the ITSco IT Investment Calculator comes from, and which are published research versus ITSco assumptions.',
  robots: { index: false, follow: false },
}

export default function BasisOfEstimatePage() {
  return (
    <>
      <Nav variant="light" />
      <main className={`${styles.root} ${sourceSerif.variable}`}>
        <BasisOfEstimate />
      </main>
      <Footer />
    </>
  )
}
