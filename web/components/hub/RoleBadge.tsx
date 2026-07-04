import { cn } from "@/lib/cn"
import type { Role } from "@/lib/hub/types"

interface RoleBadgeProps {
  role: Role
  className?: string
}

export const RoleBadge = ({ role, className }: RoleBadgeProps) => {
  if (role === "visitor") return null

  const config = {
    ambassador: {
      label: "Ambassador",
      className: "border-primary/40 bg-primary/10 text-primary-strong",
    },
    team: {
      label: "Cursor Team",
      className: "border-[#6eb5ff]/30 bg-[#6eb5ff]/10 text-[#6eb5ff]",
    },
    "community-lead": {
      label: "Community Lead",
      className: "border-[#6eb5ff]/40 bg-[#6eb5ff]/15 text-[#6eb5ff]",
    },
  }[role]

  if (!config) return null

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-medium",
        config.className,
        className
      )}
    >
      {role === "community-lead" && <span aria-hidden>★</span>}
      {config.label}
    </span>
  )
}
