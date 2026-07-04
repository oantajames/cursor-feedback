import Link from "next/link"
import { MemberAvatar } from "./MemberAvatar"
import { getMemberById } from "@/lib/hub/mock-data"
import type { CommunityEvent } from "@/lib/hub/types"
import { cn } from "@/lib/cn"

interface GroupedEventListProps {
  events: CommunityEvent[]
  className?: string
}

const formatDateHeader = (dateStr: string): string => {
  const d = new Date(dateStr)
  return d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })
}

export const GroupedEventList = ({ events, className }: GroupedEventListProps) => {
  const grouped = events.reduce<Record<string, CommunityEvent[]>>((acc, evt) => {
    const key = evt.date
    if (!acc[key]) acc[key] = []
    acc[key].push(evt)
    return acc
  }, {})

  const sortedDates = Object.keys(grouped).sort()

  return (
    <div className={cn("flex flex-col gap-6", className)}>
      {sortedDates.map((date) => (
        <div key={date}>
          <h3 className="mb-3 text-xs font-medium text-dim">{formatDateHeader(date)}</h3>
          <div className="flex flex-col gap-2">
            {grouped[date].map((evt) => {
              const host = getMemberById(evt.hostId)
              return (
                <Link
                  key={evt.id}
                  href={evt.lumaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-lg border border-border bg-surface-card p-3 transition-colors hover:border-[#333]"
                >
                  {host && <MemberAvatar member={host} size="sm" />}
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm text-foreground">{evt.title}</p>
                    <p className="text-[11px] text-muted">
                      {evt.city} {evt.countryFlag}
                    </p>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}
