import Link from "next/link"
import { Coffee, Code, Sparkles, ExternalLink } from "lucide-react"
import { Card } from "@/components/ui"
import { DotPattern } from "./DotPattern"
import { MemberAvatar } from "./MemberAvatar"
import { RoleBadge } from "./RoleBadge"
import { AvatarStack } from "./AvatarStack"
import { cn } from "@/lib/cn"
import { getMemberById } from "@/lib/hub/mock-data"
import type { CommunityEvent, EventType } from "@/lib/hub/types"

const typeIcons: Record<EventType, typeof Coffee> = {
  cafe: Coffee,
  hackathon: Code,
  other: Sparkles,
}

const typeLabels: Record<EventType, string> = {
  cafe: "Cafe",
  hackathon: "Hackathon",
  other: "Meetup",
}

interface EventCardProps {
  event: CommunityEvent
  className?: string
  showAttendees?: boolean
}

export const EventCard = ({ event, className, showAttendees = true }: EventCardProps) => {
  const host = getMemberById(event.hostId)
  const Icon = typeIcons[event.type]
  const attendees = (event.attendeeIds ?? [])
    .map((id) => getMemberById(id))
    .filter(Boolean) as NonNullable<ReturnType<typeof getMemberById>>[]

  const formattedDate = new Date(event.date).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  })

  return (
    <Card variant="elevated" className={cn("flex gap-4", className)}>
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-elevated">
        <DotPattern seed={event.id} size="sm" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="flex items-center gap-2 text-[10px] text-dim">
              <Icon className="h-3 w-3" aria-hidden />
              <span>{typeLabels[event.type]}</span>
              <span>·</span>
              <span>{formattedDate}</span>
              <span>{event.countryFlag}</span>
            </div>
            <h3 className="mt-1 text-sm font-medium text-foreground">{event.title}</h3>
            <p className="mt-0.5 text-xs text-muted">
              {event.city}, {event.country}
            </p>
          </div>
        </div>
        {host && (
          <Link
            href={`/hub/members/${host.handle}`}
            className="mt-2 inline-flex items-center gap-2 rounded-md transition-colors hover:bg-white/[0.04] p-1 -ml-1"
          >
            <MemberAvatar member={host} size="sm" />
            <span className="text-xs text-muted">{host.name}</span>
            <RoleBadge role={host.role} />
          </Link>
        )}
        {showAttendees && attendees.length > 0 && (
          <div className="mt-3 flex items-center gap-2">
            <AvatarStack members={attendees} />
            <span className="text-[10px] text-dim">
              {attendees[0]?.name.split(" ")[0]} +{attendees.length - 1} going
            </span>
          </div>
        )}
        {!event.isPast && (
          <a
            href={event.lumaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-1 text-[11px] text-primary-strong hover:underline"
          >
            RSVP on Luma
            <ExternalLink className="h-3 w-3" aria-hidden />
          </a>
        )}
      </div>
    </Card>
  )
}
