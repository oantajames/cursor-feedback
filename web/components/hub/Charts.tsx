import { CHART_POINTS } from "@/lib/hub/charts"
import { cn } from "@/lib/cn"

interface AreaChartProps {
  data: number[]
  className?: string
  height?: number
  label?: string
}

export const AreaChart = ({ data, className, height = 120, label }: AreaChartProps) => {
  const width = 400
  const padding = 4
  const max = Math.max(...data, 0.01)
  const points = data.map((v, i) => {
    const x = padding + (i / (data.length - 1)) * (width - padding * 2)
    const y = height - padding - (v / max) * (height - padding * 2)
    return `${x},${y}`
  })
  const areaPath = `M${padding},${height - padding} L${points.join(" L")} L${width - padding},${height - padding} Z`
  const linePath = `M${points.join(" L")}`

  return (
    <div className={cn("w-full", className)}>
      {label && <p className="mb-2 text-xs text-dim">{label}</p>}
      <svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
        <path d={areaPath} fill="rgba(var(--primary-rgb), 0.15)" />
        <path d={linePath} fill="none" stroke="var(--primary)" strokeWidth="1.5" />
      </svg>
    </div>
  )
}

interface StackedBarsProps {
  data: { cloud: number; local: number }[]
  className?: string
  height?: number
  label?: string
}

export const StackedBars = ({ data, className, height = 80, label }: StackedBarsProps) => {
  const width = 400
  const barWidth = (width - 8) / data.length

  return (
    <div className={cn("w-full", className)}>
      {label && <p className="mb-2 text-xs text-dim">{label}</p>}
      <svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
        {data.map((bar, i) => {
          const x = 4 + i * barWidth
          const localH = bar.local * (height - 8)
          const cloudH = bar.cloud * (height - 8)
          return (
            <g key={i}>
              <rect x={x} y={height - 4 - localH} width={barWidth - 1} height={localH} fill="var(--primary)" opacity="0.8" />
              <rect x={x} y={height - 4 - localH - cloudH} width={barWidth - 1} height={cloudH} fill="var(--primary-strong)" opacity="0.4" />
            </g>
          )
        })}
      </svg>
    </div>
  )
}

interface SparklineProps {
  data: number[]
  className?: string
}

export const Sparkline = ({ data, className }: SparklineProps) => {
  const width = 60
  const height = 20
  const max = Math.max(...data, 0.01)
  const points = data.map((v, i) => {
    const x = (i / (data.length - 1)) * width
    const y = height - (v / max) * height
    return `${x},${y}`
  })

  return (
    <svg width={width} height={height} className={cn("inline-block", className)} aria-hidden>
      <polyline points={points.join(" ")} fill="none" stroke="var(--primary)" strokeWidth="1" />
    </svg>
  )
}
