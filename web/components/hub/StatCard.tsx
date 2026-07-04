import { cn } from "@/lib/cn"
import { Sparkline } from "./Charts"

interface StatCardProps {
  label: string
  value: string | number
  delta?: string
  sparklineData?: number[]
  className?: string
}

export const StatCard = ({ label, value, delta, sparklineData, className }: StatCardProps) => {
  return (
    <div className={cn("rounded-lg border border-border bg-surface-card p-4", className)}>
      <p className="text-xs text-dim">{label}</p>
      <div className="mt-1 flex items-end justify-between gap-2">
        <p className="text-2xl font-medium text-foreground">{value}</p>
        {sparklineData && <Sparkline data={sparklineData} />}
      </div>
      {delta && <p className="mt-1 text-[10px] text-positive">{delta}</p>}
    </div>
  )
}
