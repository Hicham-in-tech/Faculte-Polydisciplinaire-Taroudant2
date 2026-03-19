import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Faculté Polydisciplinaire de Taroudant',
  description: 'Faculté Polydisciplinaire de Taroudant — Université Ibn Zohr. Formations, recherche et vie étudiante.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  )
}
