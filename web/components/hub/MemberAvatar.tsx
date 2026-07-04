import Image from "next/image"
import { Avatar } from "@/components/ui"
import { DotPattern } from "./DotPattern"
import { cn } from "@/lib/cn"
import type { Member } from "@/lib/hub/types"

interface MemberAvatarProps {
  member: Pick<Member, "id" | "initials" | "avatarUrl">
  size?: "sm" | "md" | "lg"
  className?: string
}

const sizeClasses = {
  sm: "h-7 w-7 text-[9px]",
  md: "h-9 w-9 text-[10px]",
  lg: "h-16 w-16 text-sm",
}

export const MemberAvatar = ({ member, size = "md", className }: MemberAvatarProps) => {
  if (member.avatarUrl) {
    return (
      <Image
        src={member.avatarUrl}
        alt=""
        width={size === "lg" ? 64 : size === "md" ? 36 : 28}
        height={size === "lg" ? 64 : size === "md" ? 36 : 28}
        className={cn("rounded-full border border-border object-cover", sizeClasses[size], className)}
      />
    )
  }

  return (
    <span className={cn("relative inline-flex shrink-0", sizeClasses[size], className)}>
      <span className="absolute inset-0 overflow-hidden rounded-full opacity-40">
        <DotPattern seed={member.id} size={size === "lg" ? "lg" : size === "md" ? "md" : "sm"} className="h-full w-full" />
      </span>
      <Avatar initials={member.initials} className={cn("relative h-full w-full", sizeClasses[size])} />
    </span>
  )
}
