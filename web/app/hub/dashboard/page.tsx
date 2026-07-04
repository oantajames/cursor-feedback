"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { StatCard } from "@/components/hub/StatCard"
import { AreaChart } from "@/components/hub/Charts"
import { DataTable } from "@/components/hub/DataTable"
import { MemberAvatar } from "@/components/hub/MemberAvatar"
import { StatusChip } from "@/components/hub/StatusChip"
import { generateSparkline, generateTokensSeries } from "@/lib/hub/charts"
import { getMemberById } from "@/lib/hub/mock-data"
import { useHub } from "@/lib/hub/store"
import type { EventSubmission } from "@/lib/hub/types"

const DashboardPage = () => {
  const router = useRouter()
  const { isCommunityLead, session, submissions, events, members, getAllUpcomingEvents } = useHub()

  useEffect(() => {
    if (!session) {
      router.replace("/login")
      return
    }
    if (!isCommunityLead) {
      router.replace("/hub")
    }
  }, [session, isCommunityLead, router])

  if (!isCommunityLead) return null

  const upcomingCount = getAllUpcomingEvents().length
  const ambassadorCount = members.filter((m) => m.role === "ambassador").length
  const pendingCount = submissions.filter((s) => s.status === "pending").length
  const chartData = generateTokensSeries()

  const tableData = submissions.length > 0
    ? submissions
    : ([
        {
          id: "demo-1",
          memberId: "james-howe",
          status: "pending" as const,
          submittedAt: new Date().toISOString(),
          title: "Cursor Cafe Bucharest",
          type: "cafe" as const,
          date: "2026-07-15",
          city: "Bucharest",
          region: "Europe",
          country: "Romania",
          countryFlag: "🇷🇴",
          description: "Morning coffee meetup",
          expectedSize: 40,
          lumaUrl: "https://lu.ma/demo",
        },
      ] satisfies EventSubmission[])

  const columns = [
    {
      key: "title",
      header: "Event",
      render: (row: EventSubmission) => (
        <span className="text-foreground">{row.title}</span>
      ),
    },
    {
      key: "host",
      header: "Host",
      render: (row: EventSubmission) => {
        const member = getMemberById(row.memberId)
        if (!member) return "—"
        return (
          <Link href={`/hub/members/${member.handle}`} className="flex items-center gap-2 hover:underline">
            <MemberAvatar member={member} size="sm" />
            <span className="text-foreground">{member.name}</span>
          </Link>
        )
      },
    },
    {
      key: "status",
      header: "Status",
      render: (row: EventSubmission) => <StatusChip status={row.status} />,
    },
    {
      key: "actions",
      header: "Actions",
      render: (row: EventSubmission) => (
        <Link href="/hub/review" className="text-primary-strong hover:underline">
          {row.status === "pending" ? "Review" : "View"}
        </Link>
      ),
    },
  ]

  return (
    <div className="p-6 lg:p-8">
      <h1 className="text-xl font-medium text-foreground">Community Dashboard</h1>
      <p className="mt-1 text-sm text-muted">Overview of community health and pending actions.</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Upcoming events"
          value={upcomingCount}
          delta="+3 this month"
          sparklineData={generateSparkline(1)}
        />
        <StatCard
          label="Ambassadors"
          value={ambassadorCount}
          delta="+2 this quarter"
          sparklineData={generateSparkline(2)}
        />
        <StatCard
          label="Pending reviews"
          value={pendingCount}
          sparklineData={generateSparkline(3)}
        />
        <StatCard
          label="Total events"
          value={events.length}
          delta="All time"
          sparklineData={generateSparkline(4)}
        />
      </div>

      <div className="mt-8 rounded-lg border border-border bg-surface-card p-4">
        <h2 className="mb-4 text-sm font-medium text-foreground">Community growth</h2>
        <AreaChart data={chartData} height={160} label="Event activity (48 weeks)" />
      </div>

      <div className="mt-8">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-sm font-medium text-foreground">Recent submissions</h2>
          <Link href="/hub/review" className="text-xs text-primary-strong hover:underline">
            Open review queue
          </Link>
        </div>
        <DataTable columns={columns} data={tableData.slice(0, 8)} keyExtractor={(row) => row.id} />
      </div>
    </div>
  )
}

export default DashboardPage
