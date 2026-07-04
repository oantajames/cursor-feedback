import { hashSeed } from "@/lib/hub/charts"
import { cn } from "@/lib/cn"

interface DotPatternProps {
  seed: string
  className?: string
  size?: "sm" | "md" | "lg"
}

const sizeMap = { sm: 32, md: 48, lg: 64 }

export const DotPattern = ({ seed, className, size = "md" }: DotPatternProps) => {
  const dim = sizeMap[size]
  const hash = hashSeed(seed)
  const cols = 8
  const rows = 8
  const dots: { x: number; y: number; opacity: number }[] = []

  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      const i = row * cols + col
      const r = ((hash + i * 9301 + 49297) % 233280) / 233280
      if (r > 0.35) {
        dots.push({
          x: (col + 0.5) * (dim / cols),
          y: (row + 0.5) * (dim / rows),
          opacity: 0.3 + r * 0.7,
        })
      }
    }
  }

  return (
    <svg
      width={dim}
      height={dim}
      viewBox={`0 0 ${dim} ${dim}`}
      className={cn("shrink-0", className)}
      aria-hidden
    >
      {dots.map((dot, i) => (
        <circle
          key={i}
          cx={dot.x}
          cy={dot.y}
          r={1.2}
          fill="var(--primary)"
          opacity={dot.opacity}
        />
      ))}
    </svg>
  )
}
