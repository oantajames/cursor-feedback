import { MemberAvatar } from "./MemberAvatar"
import { cn } from "@/lib/cn"
import type { Member } from "@/lib/hub/types"

interface AvatarStackProps {
  members: Member[]
  max?: number
  className?: string
}

export const AvatarStack = ({ members, max = 4, className }: AvatarStackProps) => {
  const visible = members.slice(0, max)
  const overflow = members.length - max

  return (
    <div className={cn("flex items-center", className)}>
      {visible.map((member, i) => (
        <MemberAvatar
          key={member.id}
          member={member}
          size="sm"
          className={cn("border-2 border-surface-card", i > 0 && "-ml-2")}
        />
      ))}
      {overflow > 0 && (
        <span className="-ml-2 flex h-7 w-7 items-center justify-center rounded-full border-2 border-surface-card bg-surface-elevated text-[9px] text-muted">
          +{overflow}
        </span>
      )}
    </div>
  )
}
