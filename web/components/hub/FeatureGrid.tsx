import { cn } from "@/lib/cn"
import type { ReactNode } from "react"

interface FeatureItem {
  icon: ReactNode
  title: string
  description: string
}

interface FeatureGridProps {
  items: FeatureItem[]
  className?: string
}

export const FeatureGrid = ({ items, className }: FeatureGridProps) => {
  return (
    <div className={cn("grid gap-4 sm:grid-cols-2", className)}>
      {items.map((item) => (
        <div key={item.title} className="rounded-lg border border-border bg-surface-card p-4">
          <div className="mb-2 text-primary">{item.icon}</div>
          <h3 className="text-sm font-medium text-foreground">{item.title}</h3>
          <p className="mt-1 text-xs text-muted">{item.description}</p>
        </div>
      ))}
    </div>
  )
}
