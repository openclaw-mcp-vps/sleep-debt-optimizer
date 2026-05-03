import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Sleep Debt Optimizer – Optimize Your Sleep Schedule',
  description: 'Track sleep debt accumulation and get personalized sleep schedule recommendations to minimize fatigue and maximize recovery.',
  keywords: 'sleep debt, sleep tracker, sleep schedule, fatigue recovery, sleep optimization',
  openGraph: {
    title: 'Sleep Debt Optimizer',
    description: 'Optimize sleep schedule based on sleep debt patterns',
    type: 'website'
  }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="e70a0b8f-3dc5-4d3d-9fe1-931d1267e47b"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
