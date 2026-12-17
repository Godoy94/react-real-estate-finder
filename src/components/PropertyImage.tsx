import type { Property, PropertyType } from '../types/property'

const palettes: Record<PropertyType, [string, string, string]> = {
  apartamento: ['#0ea5e9', '#1e3a8a', '#fde68a'],
  casa: ['#34d399', '#065f46', '#fef3c7'],
  cobertura: ['#f472b6', '#6d28d9', '#fde68a'],
  studio: ['#fb923c', '#9a3412', '#fef9c3'],
  kitnet: ['#a3e635', '#3f6212', '#fefce8'],
}

const variants = [
  ['#38bdf8', '#1d4ed8'],
  ['#fbbf24', '#ea580c'],
  ['#a78bfa', '#4c1d95'],
  ['#2dd4bf', '#0f766e'],
] as const

interface Props {
  property: Property
  variant?: number
  className?: string
}

/** Ilustração SVG gerada localmente (sem depender de imagens externas). */
export function PropertyImage({ property, variant = 0, className }: Props) {
  const [skyA, skyB, light] = palettes[property.type]
  const [altA, altB] = variants[variant % variants.length]
  const top = variant % 2 === 0 ? skyA : altA
  const bottom = variant % 2 === 0 ? skyB : altB
  const seed = Number(property.id.replace(/\D/g, '')) || 1
  const gid = `bg-${property.id}-${variant}`
  const isHouse = property.type === 'casa'
  const floors = property.type === 'cobertura' ? 7 : property.type === 'kitnet' ? 3 : 5
  const windows = []
  if (!isHouse) {
    for (let f = 0; f < floors; f++) {
      for (let c = 0; c < 4; c++) {
        const lit = (seed + f * 3 + c * 7 + variant) % 3 !== 0
        windows.push(
          <rect
            key={`${f}-${c}`}
            x={150 + c * 26}
            y={190 - (floors - 1 - f) * 22 - 14}
            width={14}
            height={12}
            rx={2}
            fill={lit ? light : '#cbd5e1'}
            opacity={lit ? 0.95 : 0.7}
          />,
        )
      }
    }
  }

  return (
    <svg
      className={className}
      viewBox="0 0 400 260"
      role="img"
      aria-label={`Ilustração: ${property.title}`}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset="1" stopColor={bottom} />
        </linearGradient>
      </defs>
      <rect width="400" height="260" fill={`url(#${gid})`} />
      <circle cx={320 - variant * 30} cy={60} r={26} fill="#fff7cc" opacity="0.85" />
      {variant === 3 ? (
        <g>
          <rect x="0" y="150" width="400" height="110" fill="#f5e6c8" />
          <rect x="40" y="90" width="320" height="110" rx="6" fill="#e2e8f0" />
          <rect x="60" y="110" width="120" height="70" rx="4" fill={light} opacity="0.8" />
          <rect x="210" y="110" width="60" height="90" rx="3" fill="#475569" />
          <rect x="290" y="120" width="50" height="40" rx="3" fill={light} opacity="0.8" />
        </g>
      ) : variant === 2 ? (
        <g>
          <rect x="0" y="190" width="400" height="70" fill="#0c4a6e" opacity="0.6" />
          <rect x="60" y="170" width="280" height="18" rx="8" fill="#e0f2fe" />
          <rect x="80" y="80" width="240" height="90" rx="4" fill="#f1f5f9" />
          <rect x="95" y="95" width="210" height="60" fill={light} opacity="0.75" />
        </g>
      ) : (
        <g>
          <rect x="0" y="215" width="400" height="45" fill="#14532d" opacity="0.55" />
          <rect x="30" y="120" width="70" height="100" fill="#f8fafc" opacity="0.35" />
          <rect x="300" y="100" width="70" height="120" fill="#f8fafc" opacity="0.35" />
          {isHouse ? (
            <g>
              <polygon points="110,140 200,75 290,140" fill="#7f1d1d" />
              <rect x="130" y="140" width="140" height="80" fill="#fef3c7" />
              <rect x="185" y="170" width="30" height="50" fill="#78350f" />
              <rect x="145" y="155" width="28" height="26" fill={light} stroke="#78350f" strokeWidth="2" />
              <rect x="228" y="155" width="28" height="26" fill={light} stroke="#78350f" strokeWidth="2" />
            </g>
          ) : (
            <g>
              <rect x="140" y={196 - floors * 22} width="120" height={floors * 22 + 24} rx="3" fill="#f8fafc" />
              {property.type === 'cobertura' && <rect x="150" y={196 - floors * 22 - 12} width="100" height="12" fill="#0f766e" />}
              {windows}
              <rect x="190" y="196" width="22" height="24" fill="#334155" />
            </g>
          )}
          <circle cx="60" cy="200" r="18" fill="#166534" />
          <rect x="57" y="205" width="6" height="18" fill="#78350f" />
          <circle cx="345" cy="202" r="16" fill="#166534" />
          <rect x="342" y="206" width="6" height="16" fill="#78350f" />
        </g>
      )}
    </svg>
  )
}
