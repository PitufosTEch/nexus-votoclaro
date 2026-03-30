import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Analisis IA',
  description: 'Analiza votaciones, compara legisladores y descubre tendencias con inteligencia artificial.',
}

export default function AnalisisLayout({ children }: { children: React.ReactNode }) {
  return children
}
