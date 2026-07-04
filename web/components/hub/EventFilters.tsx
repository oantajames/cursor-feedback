"use client"

import { Chip } from "@/components/ui"
import { cn } from "@/lib/cn"
import { regions } from "@/lib/hub/mock-data"
import type { EventType } from "@/lib/hub/types"

interface EventFiltersProps {
  typeFilter: EventType | "all"
  regionFilter: string
  dateFilter: "all" | "week" | "month"
  onTypeChange: (type: EventType | "all") => void
  onRegionChange: (region: string) => void
  onDateChange: (date: "all" | "week" | "month") => void
  className?: string
}

const types: { value: EventType | "all"; label: string }[] = [
  { value: "all", label: "All types" },
  { value: "cafe", label: "Cafe" },
  { value: "hackathon", label: "Hackathon" },
  { value: "other", label: "Meetup" },
]

const dates: { value: "all" | "week" | "month"; label: string }[] = [
  { value: "all", label: "Any time" },
  { value: "week", label: "This week" },
  { value: "month", label: "This month" },
]

export const EventFilters = ({
  typeFilter,
  regionFilter,
  dateFilter,
  onTypeChange,
  onRegionChange,
  onDateChange,
  className,
}: EventFiltersProps) => {
  return (
    <div className={cn("flex flex-wrap gap-4", className)}>
      <div className="flex flex-wrap gap-1.5">
        {types.map((t) => (
          <button
            key={t.value}
            type="button"
            onClick={() => onTypeChange(t.value)}
            className={cn(
              "rounded-full border px-2.5 py-1 text-[11px] transition-colors",
              typeFilter === t.value
                ? "border-primary/40 bg-primary/15 text-primary-strong"
                : "border-border bg-surface-elevated text-muted hover:text-foreground"
            )}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-1.5">
        {regions.map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => onRegionChange(r)}
            className={cn(
              "rounded-full border px-2.5 py-1 text-[11px] transition-colors",
              regionFilter === r
                ? "border-primary/40 bg-primary/15 text-primary-strong"
                : "border-border bg-surface-elevated text-muted hover:text-foreground"
            )}
          >
            {r}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-1.5">
        {dates.map((d) => (
          <button
            key={d.value}
            type="button"
            onClick={() => onDateChange(d.value)}
            className={cn(
              "rounded-full border px-2.5 py-1 text-[11px] transition-colors",
              dateFilter === d.value
                ? "border-primary/40 bg-primary/15 text-primary-strong"
                : "border-border bg-surface-elevated text-muted hover:text-foreground"
            )}
          >
            {d.label}
          </button>
        ))}
      </div>
    </div>
  )
}
