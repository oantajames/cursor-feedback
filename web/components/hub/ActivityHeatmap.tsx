import { generateHeatmapData, HEATMAP_COLS, HEATMAP_ROWS } from "@/lib/hub/charts"
import { hashSeed } from "@/lib/hub/charts"
import { cn } from "@/lib/cn"

const levelColors = [
  "var(--panel-card)",
  "rgba(var(--primary-rgb), 0.25)",
  "rgba(var(--primary-rgb), 0.45)",
  "rgba(var(--primary-rgb), 0.65)",
  "var(--primary)",
]

interface ActivityHeatmapProps {
  seed?: string
  className?: string
}

export const ActivityHeatmap = ({ seed = "default", className }: ActivityHeatmapProps) => {
  const data = generateHeatmapData(hashSeed(seed))
  const cellSize = 10
  const gap = 2
  const width = HEATMAP_COLS * (cellSize + gap)
  const height = HEATMAP_ROWS * (cellSize + gap)

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className={cn("max-w-full", className)}
      role="img"
      aria-label="Activity heatmap"
    >
      {data.map((level, i) => {
        const col = Math.floor(i / HEATMAP_ROWS)
        const row = i % HEATMAP_ROWS
        return (
          <rect
            key={i}
            x={col * (cellSize + gap)}
            y={row * (cellSize + gap)}
            width={cellSize}
            height={cellSize}
            rx={2}
            fill={levelColors[level]}
          />
        )
      })}
    </svg>
  )
}
