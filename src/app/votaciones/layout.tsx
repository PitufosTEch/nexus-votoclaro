import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Votaciones',
  description: 'Historial de votaciones en la Camara de Diputados y el Senado de Chile.',
}

export default function VotacionesLayout({ children }: { children: React.ReactNode }) {
  return children
}
