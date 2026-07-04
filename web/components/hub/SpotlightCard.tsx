import Link from "next/link"
import { Card } from "@/components/ui"
import { MemberAvatar } from "./MemberAvatar"
import { RoleBadge } from "./RoleBadge"
import { DotPattern } from "./DotPattern"
import type { Member } from "@/lib/hub/types"
import { cn } from "@/lib/cn"

interface SpotlightCardProps {
  member: Member
  className?: string
}

export const SpotlightCard = ({ member, className }: SpotlightCardProps) => {
  return (
    <Card variant="elevated" className={cn("relative overflow-hidden", className)}>
      <div className="absolute right-0 top-0 opacity-20">
        <DotPattern seed={member.id} size="lg" />
      </div>
      <p className="text-[10px] font-medium uppercase tracking-wide text-dim">Member Spotlight</p>
      <div className="mt-4 flex items-center gap-4">
        <MemberAvatar member={member} size="lg" />
        <div>
          <Link href={`/hub/members/${member.handle}`} className="text-base font-medium text-foreground hover:underline">
            {member.name}
          </Link>
          <p className="text-xs text-muted">@{member.handle}</p>
          <div className="mt-1 flex items-center gap-2">
            <RoleBadge role={member.role} />
            <span className="text-[11px] text-dim">
              {member.city}, {member.countryFlag}
            </span>
          </div>
        </div>
      </div>
      <p className="mt-4 text-xs text-muted">
        {member.stats.eventsHosted} events hosted · {member.stats.attendeesReached} attendees reached
      </p>
    </Card>
  )
}
