import { headlineStats } from "@/lib/hub/mock-data"
import { cn } from "@/lib/cn"

interface HeadlineStatsProps {
  className?: string
}

export const HeadlineStats = ({ className }: HeadlineStatsProps) => {
  return (
    <div className={cn("flex flex-col gap-4", className)}>
      {headlineStats.map((stat) => (
        <div key={stat.label}>
          <p className="text-2xl font-medium text-foreground">{stat.value}</p>
          <p className="text-xs text-muted">{stat.label}</p>
        </div>
      ))}
    </div>
  )
}
