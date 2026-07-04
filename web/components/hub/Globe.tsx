import { cn } from "@/lib/cn"

interface GlobePoint {
  latitude: number
  longitude: number
  label?: string
}

interface GlobeProps {
  points?: GlobePoint[]
  className?: string
  size?: number
}

const latLonToXY = (lat: number, lon: number, cx: number, cy: number, r: number) => {
  const phi = ((90 - lat) * Math.PI) / 180
  const theta = ((lon + 180) * Math.PI) / 180
  const x = cx + r * Math.sin(phi) * Math.cos(theta)
  const y = cy + r * Math.cos(phi)
  return { x, y }
}

export const Globe = ({ points = [], className, size = 280 }: GlobeProps) => {
  const cx = size / 2
  const cy = size / 2
  const r = size * 0.38
  const dots: { x: number; y: number }[] = []

  for (let row = 0; row < 20; row += 1) {
    for (let col = 0; col < 40; col += 1) {
      const lat = 90 - (row / 19) * 180
      const lon = (col / 39) * 360 - 180
      const { x, y } = latLonToXY(lat, lon, cx, cy, r)
      const dist = Math.sqrt((x - cx) ** 2 + (y - cy) ** 2)
      if (dist <= r) {
        dots.push({ x, y })
      }
    }
  }

  const glowPoints = points.map((p) => latLonToXY(p.latitude, p.longitude, cx, cy, r))

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className={cn("shrink-0", className)}
      aria-hidden
    >
      <defs>
        <radialGradient id="globe-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.08" />
          <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
        </radialGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <circle cx={cx} cy={cy} r={r + 20} fill="url(#globe-halo)" />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="var(--border)" strokeWidth="0.5" opacity="0.5" />
      {dots.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r={0.8} fill="var(--text-dim)" opacity="0.25" />
      ))}
      {glowPoints.map((p, i) => (
        <g key={i} filter="url(#glow)">
          <circle cx={p.x} cy={p.y} r={4} fill="var(--primary)" opacity="0.9" />
          <circle cx={p.x} cy={p.y} r={8} fill="var(--primary)" opacity="0.2" />
        </g>
      ))}
    </svg>
  )
}
