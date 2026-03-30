import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Legisladores',
  description: 'Directorio de diputados y senadores de Chile. Busca por nombre, partido o region.',
}

export default function LegisladoresLayout({ children }: { children: React.ReactNode }) {
  return children
}
