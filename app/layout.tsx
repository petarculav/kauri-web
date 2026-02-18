import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Kauri Split - Day & Night Bar',
  description: 'Iconic day & night bar in Split. Coffee by day, nightlife by night.',
  keywords: ['Kauri', 'Split', 'bar', 'coffee', 'nightclub', 'Croatia'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
