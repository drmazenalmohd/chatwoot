import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AeroChat - Arabic-First Chatbot Builder',
  description: 'Build intelligent Arabic chatbots with ease',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl">
      <body className="antialiased">{children}</body>
    </html>
  )
}
