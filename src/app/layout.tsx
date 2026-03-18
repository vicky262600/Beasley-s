import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: "Beasley's Lounge & Grill — Terrace, BC",
  description: 'Where bold flavours meet warm hospitality. Located at 4553 Greig Ave., Terrace, BC. Open Mon–Sat 4–11 pm.',
  openGraph: {
    title: "Beasley's Lounge & Grill",
    description: 'Where bold flavours meet warm hospitality.',
    url: 'https://beasleyslounge.ca',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
