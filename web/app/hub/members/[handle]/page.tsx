"use client"

import { useEffect, useMemo } from "react"
import { useParams, useRouter } from "next/navigation"
import Link from "next/link"
import { ExternalLink } from "lucide-react"
import { MemberAvatar } from "@/components/hub/MemberAvatar"
import { RoleBadge } from "@/components/hub/RoleBadge"
import { ActivityHeatmap } from "@/components/hub/ActivityHeatmap"
import { AreaChart, StackedBars } from "@/components/hub/Charts"
import { EventCard } from "@/components/hub/EventCard"
import { getMemberByHandle, getEventsByHost } from "@/lib/hub/mock-data"
import { generateAgentsSeries, generateTokensSeries } from "@/lib/hub/charts"
import { useHub } from "@/lib/hub/store"

const MemberProfilePage = () => {
  const params = useParams()
  const router = useRouter()
  const { currentMember, events: allEvents } = useHub()
  const handle = params.handle as string

  const member = useMemo(() => {
    if (handle === "me" && currentMember) return currentMember
    return getMemberByHandle(handle)
  }, [handle, currentMember])

  useEffect(() => {
    if (handle === "me" && !currentMember) {
      router.replace("/login")
    }
  }, [handle, currentMember, router])

  const hostedEvents = useMemo(() => {
    if (!member) return []
    const fromSeed = getEventsByHost(member.id)
    const fromApproved = allEvents.filter((e) => e.hostId === member.id && !fromSeed.find((s) => s.id === e.id))
    return [...fromSeed, ...fromApproved].sort((a, b) => b.date.localeCompare(a.date))
  }, [member, allEvents])

  if (!member) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center">
        <p className="text-sm text-muted">Member not found.</p>
        <Link href="/hub/directory" className="mt-2 text-xs text-primary-strong hover:underline">
          Back to directory
        </Link>
      </div>
    )
  }

  const tokensSeries = generateTokensSeries()
  const agentsSeries = generateAgentsSeries()
  const joinedDate = new Date()
  joinedDate.setDate(joinedDate.getDate() - member.joinedDaysAgo)

  return (
    <div className="p-6 lg:p-8">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
        <MemberAvatar member={member} size="lg" />
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-xl font-medium text-foreground">{member.name}</h1>
            <RoleBadge role={member.role} />
          </div>
          <p className="mt-1 text-sm text-muted">@{member.handle}</p>
          {member.title && <p className="mt-1 text-xs text-dim">{member.title}</p>}
          <p className="mt-2 text-xs text-muted">
            {member.city}, {member.country} {member.countryFlag} · Joined{" "}
            {joinedDate.toLocaleDateString("en-US", { month: "short", year: "numeric" })}
          </p>
          {member.social && member.social.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {member.social.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-md border border-border px-2 py-1 text-[11px] text-muted transition-colors hover:text-foreground"
                >
                  {link.label}
                  <ExternalLink className="h-3 w-3" aria-hidden />
                </a>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg border border-border bg-surface-card p-4">
          <p className="text-xs text-dim">Events hosted</p>
          <p className="mt-1 text-2xl font-medium text-foreground">{member.stats.eventsHosted}</p>
        </div>
        <div className="rounded-lg border border-border bg-surface-card p-4">
          <p className="text-xs text-dim">Attendees reached</p>
          <p className="mt-1 text-2xl font-medium text-foreground">{member.stats.attendeesReached}</p>
        </div>
        <div className="rounded-lg border border-border bg-surface-card p-4">
          <p className="text-xs text-dim">Longest streak</p>
          <p className="mt-1 text-2xl font-medium text-foreground">{member.stats.longestStreak}</p>
        </div>
        <div className="rounded-lg border border-border bg-surface-card p-4">
          <p className="text-xs text-dim">Regions</p>
          <p className="mt-1 text-2xl font-medium text-foreground">{member.stats.regions}</p>
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-lg border border-border bg-surface-card p-4">
          <h2 className="mb-3 text-sm font-medium text-foreground">Activity</h2>
          <ActivityHeatmap seed={member.id} />
        </div>
        <div className="rounded-lg border border-border bg-surface-card p-4">
          <h2 className="mb-3 text-sm font-medium text-foreground">Event activity</h2>
          <AreaChart data={tokensSeries} height={100} />
          <div className="mt-4">
            <StackedBars data={agentsSeries.slice(0, 24)} height={60} label="Monthly breakdown" />
          </div>
        </div>
      </div>

      {member.achievements.length > 0 && (
        <section className="mt-8">
          <h2 className="mb-4 text-sm font-medium text-foreground">Achievements</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {member.achievements.map((a) => (
              <div key={a.id} className="rounded-lg border border-border bg-surface-card p-4">
                <span className="text-lg" aria-hidden>
                  {a.icon}
                </span>
                <p className="mt-2 text-sm font-medium text-foreground">{a.name}</p>
                <p className="mt-0.5 text-xs text-muted">{a.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="mt-8">
        <h2 className="mb-4 text-sm font-medium text-foreground">
          Events hosted ({hostedEvents.length})
        </h2>
        {hostedEvents.length === 0 ? (
          <p className="text-sm text-muted">No events hosted yet.</p>
        ) : (
          <div className="flex flex-col gap-4">
            {hostedEvents.map((evt) => (
              <EventCard key={evt.id} event={evt} showAttendees={false} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

export default MemberProfilePage
