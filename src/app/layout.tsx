import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import '@/styles/globals.css'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'

const inter = Inter({ subsets: ['latin'] })

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#2563eb',
}

export const metadata: Metadata = {
  title: {
    default: 'Nexus VotoClaro — Transparencia Legislativa Chile',
    template: '%s | Nexus VotoClaro',
  },
  description: 'Plataforma de transparencia legislativa que permite consultar, analizar y comparar votaciones de diputados y senadores de Chile usando inteligencia artificial.',
  keywords: ['votaciones', 'chile', 'congreso', 'diputados', 'senadores', 'transparencia', 'legislativa', 'IA'],
  authors: [{ name: 'PitufosTech' }],
  openGraph: {
    type: 'website',
    locale: 'es_CL',
    siteName: 'Nexus VotoClaro',
    title: 'Nexus VotoClaro — Transparencia Legislativa Chile',
    description: 'Consulta, analiza y compara votaciones del Congreso de Chile con inteligencia artificial.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nexus VotoClaro',
    description: 'Transparencia legislativa impulsada por IA para Chile.',
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className={inter.className}>
        <div className="flex min-h-screen flex-col">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  )
}
