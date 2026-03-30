const colorMap: Record<string, string> = {
  blue: 'bg-blue-100 text-blue-800',
  green: 'bg-green-100 text-green-800',
  red: 'bg-red-100 text-red-800',
  yellow: 'bg-yellow-100 text-yellow-800',
  gray: 'bg-gray-100 text-gray-800',
  purple: 'bg-purple-100 text-purple-800',
  pink: 'bg-pink-100 text-pink-800',
  indigo: 'bg-indigo-100 text-indigo-800',
}

interface BadgeProps {
  text: string
  color?: keyof typeof colorMap
  className?: string
}

export function Badge({ text, color = 'gray', className = '' }: BadgeProps) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${colorMap[color] || colorMap.gray} ${className}`}>
      {text}
    </span>
  )
}

const partidoColors: Record<string, keyof typeof colorMap> = {
  'RN': 'blue',
  'UDI': 'blue',
  'Evopoli': 'blue',
  'PS': 'red',
  'PPD': 'red',
  'PC': 'red',
  'CS': 'purple',
  'RD': 'green',
  'FA': 'green',
  'DC': 'yellow',
  'PL': 'indigo',
  'Republicanos': 'pink',
}

export function PartidoBadge({ partido }: { partido: string }) {
  const color = partidoColors[partido] || 'gray'
  return <Badge text={partido} color={color} />
}

export function ResultadoBadge({ resultado }: { resultado: 'aprobado' | 'rechazado' | 'empate' }) {
  const color = resultado === 'aprobado' ? 'green' : resultado === 'rechazado' ? 'red' : 'yellow'
  const text = resultado.charAt(0).toUpperCase() + resultado.slice(1)
  return <Badge text={text} color={color} />
}

export function VotoBadge({ voto }: { voto: string }) {
  const map: Record<string, keyof typeof colorMap> = {
    'a_favor': 'green', 'en_contra': 'red', 'abstencion': 'yellow', 'pareo': 'purple', 'ausente': 'gray'
  }
  const labels: Record<string, string> = {
    'a_favor': 'A favor', 'en_contra': 'En contra', 'abstencion': 'Abstencion', 'pareo': 'Pareo', 'ausente': 'Ausente'
  }
  return <Badge text={labels[voto] || voto} color={map[voto] || 'gray'} />
}
