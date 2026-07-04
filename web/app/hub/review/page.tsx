"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Check, X } from "lucide-react"
import { Button, Textarea } from "@/components/ui"
import { StatusChip } from "@/components/hub/StatusChip"
import { MemberAvatar } from "@/components/hub/MemberAvatar"
import { getMemberById } from "@/lib/hub/mock-data"
import { useHub } from "@/lib/hub/store"
import type { EventSubmission } from "@/lib/hub/types"

const ReviewCard = ({
  submission,
  onApprove,
  onDecline,
}: {
  submission: EventSubmission
  onApprove: (id: string, note?: string) => void
  onDecline: (id: string, note?: string) => void
}) => {
  const [note, setNote] = useState("")
  const member = getMemberById(submission.memberId)

  return (
    <div className="rounded-lg border border-border bg-surface-card p-4">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-medium text-foreground">{submission.title}</h3>
            <StatusChip status={submission.status} />
          </div>
          <p className="mt-1 text-xs text-muted">
            {submission.city}, {submission.country} {submission.countryFlag} · {submission.date}
          </p>
          <p className="mt-2 text-xs text-muted">{submission.description}</p>
          <div className="mt-3 flex flex-wrap gap-3 text-[11px] text-dim">
            <span className="capitalize">{submission.type}</span>
            <span>~{submission.expectedSize} attendees</span>
            <a href={submission.lumaUrl} target="_blank" rel="noopener noreferrer" className="text-primary-strong hover:underline">
              Luma link
            </a>
          </div>
        </div>
        {member && (
          <div className="flex shrink-0 flex-col items-end gap-1">
            <MemberAvatar member={member} size="sm" />
            <span className="text-[10px] text-muted">{member.name}</span>
          </div>
        )}
      </div>

      {submission.status === "pending" && (
        <div className="mt-4 border-t border-border pt-4">
          <Textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Optional reviewer note..."
            rows={2}
            className="mb-3 text-xs"
          />
          <div className="flex gap-2">
            <Button
              type="button"
              onClick={() => onApprove(submission.id, note || undefined)}
              className="gap-1 bg-positive/15 text-positive hover:bg-positive/25 border-positive/30"
            >
              <Check className="h-3.5 w-3.5" aria-hidden />
              Approve
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={() => onDecline(submission.id, note || undefined)}
              className="w-auto gap-1 px-3 text-negative"
            >
              <X className="h-3.5 w-3.5" aria-hidden />
              Decline
            </Button>
          </div>
        </div>
      )}

      {submission.reviewerNote && submission.status !== "pending" && (
        <p className="mt-3 text-xs text-dim">Note: {submission.reviewerNote}</p>
      )}
    </div>
  )
}

const ReviewPage = () => {
  const router = useRouter()
  const { submissions, isTeamOrLead, session, approveSubmission, declineSubmission } = useHub()
  const [filter, setFilter] = useState<"pending" | "all">("pending")

  useEffect(() => {
    if (!session) {
      router.replace("/login")
      return
    }
    if (!isTeamOrLead) {
      router.replace("/hub")
    }
  }, [session, isTeamOrLead, router])

  const filtered = submissions
    .filter((s) => (filter === "pending" ? s.status === "pending" : true))
    .sort((a, b) => b.submittedAt.localeCompare(a.submittedAt))

  if (!isTeamOrLead) return null

  return (
    <div className="p-6 lg:p-8">
      <h1 className="text-xl font-medium text-foreground">Review queue</h1>
      <p className="mt-1 text-sm text-muted">Approve or decline ambassador event submissions.</p>

      <div className="mt-6 flex gap-2">
        <button
          type="button"
          onClick={() => setFilter("pending")}
          className={`rounded-full border px-3 py-1 text-[11px] transition-colors ${
            filter === "pending"
              ? "border-primary/40 bg-primary/15 text-primary-strong"
              : "border-border text-muted hover:text-foreground"
          }`}
        >
          Pending ({submissions.filter((s) => s.status === "pending").length})
        </button>
        <button
          type="button"
          onClick={() => setFilter("all")}
          className={`rounded-full border px-3 py-1 text-[11px] transition-colors ${
            filter === "all"
              ? "border-primary/40 bg-primary/15 text-primary-strong"
              : "border-border text-muted hover:text-foreground"
          }`}
        >
          All submissions
        </button>
      </div>

      <div className="mt-6 flex flex-col gap-3">
        {filtered.length === 0 ? (
          <div className="rounded-lg border border-border bg-surface-card py-12 text-center">
            <p className="text-sm text-muted">No submissions in this queue.</p>
          </div>
        ) : (
          filtered.map((sub) => (
            <ReviewCard
              key={sub.id}
              submission={sub}
              onApprove={approveSubmission}
              onDecline={declineSubmission}
            />
          ))
        )}
      </div>
    </div>
  )
}

export default ReviewPage
