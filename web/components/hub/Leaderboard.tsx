import Link from "next/link"
import { DotPattern } from "./DotPattern"
import { MemberAvatar } from "./MemberAvatar"
import type { Member } from "@/lib/hub/types"
import { cn } from "@/lib/cn"

interface LeaderboardProps {
  members: Member[]
  className?: string
}

export const Leaderboard = ({ members, className }: LeaderboardProps) => {
  const ranked = [...members]
    .filter((m) => m.role === "ambassador")
    .sort((a, b) => b.stats.eventsHosted - a.stats.eventsHosted)

  return (
    <div className={cn("overflow-hidden rounded-lg border border-border", className)}>
      <table className="w-full text-left text-xs">
        <thead>
          <tr className="border-b border-border bg-surface-elevated">
            <th className="px-4 py-2.5 font-medium text-dim">Rank</th>
            <th className="px-4 py-2.5 font-medium text-dim">Ambassador</th>
            <th className="px-4 py-2.5 font-medium text-dim">Events</th>
            <th className="px-4 py-2.5 font-medium text-dim">Reach</th>
          </tr>
        </thead>
        <tbody>
          {ranked.map((member, i) => (
            <tr key={member.id} className="border-b border-border-soft last:border-0">
              <td className="px-4 py-3 text-dim">{i + 1}</td>
              <td className="px-4 py-3">
                <Link href={`/hub/members/${member.handle}`} className="flex items-center gap-2 hover:underline">
                  <MemberAvatar member={member} size="sm" />
                  <span className="text-foreground">{member.name}</span>
                </Link>
              </td>
              <td className="px-4 py-3 text-muted">{member.stats.eventsHosted}</td>
              <td className="px-4 py-3 text-muted">{member.stats.attendeesReached}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
