import { cn } from "@/lib/cn"
import type { SubmissionStatus } from "@/lib/hub/types"

interface StatusChipProps {
  status: SubmissionStatus
  className?: string
}

const config: Record<SubmissionStatus, { label: string; className: string }> = {
  pending: { label: "Pending", className: "border-border bg-surface-elevated text-dim" },
  approved: { label: "Approved", className: "border-positive/30 bg-positive/10 text-positive" },
  declined: { label: "Declined", className: "border-negative/30 bg-negative/10 text-negative" },
}

export const StatusChip = ({ status, className }: StatusChipProps) => {
  const { label, className: statusClass } = config[status]
  return (
    <span
      className={cn(
        "inline-flex rounded-full border px-2 py-0.5 text-[10px] font-medium",
        statusClass,
        className
      )}
    >
      {label}
    </span>
  )
}
