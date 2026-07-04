import Link from "next/link"
import { MemberAvatar } from "./MemberAvatar"
import { RoleBadge } from "./RoleBadge"
import { DotPattern } from "./DotPattern"
import { getMemberById } from "@/lib/hub/mock-data"
import type { PulseEntry } from "@/lib/hub/types"
import { cn } from "@/lib/cn"

const timeAgo = (iso: string): string => {
  const diff = Date.now() - new Date(iso).getTime()
  const hours = Math.floor(diff / (1000 * 60 * 60))
  if (hours < 1) return "just now"
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  return `${days}d ago`
}

interface PulseFeedProps {
  entries: PulseEntry[]
  className?: string
}

export const PulseFeed = ({ entries, className }: PulseFeedProps) => {
  return (
    <div className={cn("flex flex-col gap-3", className)}>
      {entries.map((entry) => {
        const member = entry.memberId ? getMemberById(entry.memberId) : null
        return (
          <div key={entry.id} className="flex items-start gap-3 rounded-lg border border-border bg-surface-card p-3">
            {member ? (
              <Link href={`/hub/members/${member.handle}`}>
                <MemberAvatar member={member} size="sm" />
              </Link>
            ) : (
              <DotPattern seed={entry.id} size="sm" />
            )}
            <div className="min-w-0 flex-1">
              <p className="text-xs text-foreground">
                {member && (
                  <Link href={`/hub/members/${member.handle}`} className="font-medium hover:underline">
                    {member.name}
                  </Link>
                )}{" "}
                <span className="text-muted">{entry.action}</span>{" "}
                <span className="text-foreground">{entry.detail}</span>
              </p>
              <div className="mt-1 flex items-center gap-2">
                {member && <RoleBadge role={member.role} />}
                <span className="text-[10px] text-dim">{timeAgo(entry.timestamp)}</span>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
