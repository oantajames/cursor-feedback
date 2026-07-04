"use client"

import { useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { StatusChip } from "@/components/hub/StatusChip"
import { getMemberById } from "@/lib/hub/mock-data"
import { useHub } from "@/lib/hub/store"
import type { EventSubmission } from "@/lib/hub/types"

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })

const SubmissionRow = ({ submission }: { submission: EventSubmission }) => {
  const member = getMemberById(submission.memberId)

  return (
    <div className="rounded-lg border border-border bg-surface-card p-4">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-medium text-foreground">{submission.title}</h3>
            <StatusChip status={submission.status} />
          </div>
          <p className="mt-1 text-xs text-muted">
            {submission.city}, {submission.country} {submission.countryFlag} · {submission.date}
          </p>
          <p className="mt-2 text-xs text-dim capitalize">{submission.type}</p>
        </div>
        <p className="shrink-0 text-[10px] text-dim">Submitted {formatDate(submission.submittedAt)}</p>
      </div>
      {submission.reviewerNote && (
        <p className="mt-3 rounded-md border border-border bg-surface-elevated px-3 py-2 text-xs text-muted">
          Reviewer note: {submission.reviewerNote}
        </p>
      )}
      {member && submission.status === "approved" && (
        <a
          href={submission.lumaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-block text-[11px] text-primary-strong hover:underline"
        >
          View on Luma →
        </a>
      )}
    </div>
  )
}

const SubmissionsPage = () => {
  const router = useRouter()
  const { submissions, currentMember, isAmbassador, session } = useHub()

  useEffect(() => {
    if (!session) {
      router.replace("/login")
      return
    }
    if (!isAmbassador) {
      router.replace("/hub")
    }
  }, [session, isAmbassador, router])

  const mySubmissions = submissions
    .filter((s) => s.memberId === currentMember?.id)
    .sort((a, b) => b.submittedAt.localeCompare(a.submittedAt))

  if (!isAmbassador) return null

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-medium text-foreground">My Events</h1>
          <p className="mt-1 text-sm text-muted">Track your submitted events and review status.</p>
        </div>
        <Link
          href="/hub/events/submit"
          className="inline-flex items-center justify-center rounded-full border border-primary/50 bg-primary/15 px-4 py-2 text-xs text-primary-strong transition-colors hover:bg-primary/25"
        >
          Submit new event
        </Link>
      </div>

      {mySubmissions.length === 0 ? (
        <div className="rounded-lg border border-border bg-surface-card py-12 text-center">
          <p className="text-sm text-muted">No submissions yet.</p>
          <Link href="/hub/events/submit" className="mt-2 inline-block text-xs text-primary-strong hover:underline">
            Submit your first event
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {mySubmissions.map((sub) => (
            <SubmissionRow key={sub.id} submission={sub} />
          ))}
        </div>
      )}
    </div>
  )
}

export default SubmissionsPage
