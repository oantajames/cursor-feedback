"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { EventCard } from "@/components/hub/EventCard"
import { EventFilters } from "@/components/hub/EventFilters"
import { Tab } from "@/components/ui"
import { useHub } from "@/lib/hub/store"
import type { EventType } from "@/lib/hub/types"
import { cn } from "@/lib/cn"

const isWithinDays = (dateStr: string, days: number): boolean => {
  const eventDate = new Date(dateStr)
  const now = new Date()
  const diff = eventDate.getTime() - now.getTime()
  return diff >= 0 && diff <= days * 24 * 60 * 60 * 1000
}

const EventsPage = () => {
  const { getAllUpcomingEvents, getAllPastEvents, isAmbassador } = useHub()
  const [tab, setTab] = useState<"upcoming" | "past">("upcoming")
  const [typeFilter, setTypeFilter] = useState<EventType | "all">("all")
  const [regionFilter, setRegionFilter] = useState("All")
  const [dateFilter, setDateFilter] = useState<"all" | "week" | "month">("all")

  const events = tab === "upcoming" ? getAllUpcomingEvents() : getAllPastEvents()

  const filtered = useMemo(() => {
    return events.filter((evt) => {
      if (typeFilter !== "all" && evt.type !== typeFilter) return false
      if (regionFilter !== "All" && evt.region !== regionFilter) return false
      if (tab === "upcoming" && dateFilter === "week" && !isWithinDays(evt.date, 7)) return false
      if (tab === "upcoming" && dateFilter === "month" && !isWithinDays(evt.date, 30)) return false
      return true
    })
  }, [events, typeFilter, regionFilter, dateFilter, tab])

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-medium text-foreground">Events</h1>
          <p className="mt-1 text-sm text-muted">Upcoming and past community gatherings worldwide.</p>
        </div>
        {isAmbassador && (
          <Link
            href="/hub/events/submit"
            className="inline-flex items-center justify-center rounded-full border border-primary/50 bg-primary/15 px-4 py-2 text-xs text-primary-strong transition-colors hover:bg-primary/25"
          >
            Submit event
          </Link>
        )}
      </div>

      <div className="mb-6 flex gap-1 border-b border-border" role="tablist">
        <Tab active={tab === "upcoming"} onClick={() => setTab("upcoming")}>
          Upcoming
        </Tab>
        <Tab active={tab === "past"} onClick={() => setTab("past")}>
          Past
        </Tab>
      </div>

      <EventFilters
        typeFilter={typeFilter}
        regionFilter={regionFilter}
        dateFilter={dateFilter}
        onTypeChange={setTypeFilter}
        onRegionChange={setRegionFilter}
        onDateChange={setDateFilter}
        className="mb-6"
      />

      <p className="mb-4 text-xs text-dim">{filtered.length} event{filtered.length !== 1 ? "s" : ""}</p>

      <div className={cn("flex flex-col gap-4", filtered.length === 0 && "py-12 text-center")}>
        {filtered.length === 0 ? (
          <p className="text-sm text-muted">No events match your filters.</p>
        ) : (
          filtered.map((evt) => <EventCard key={evt.id} event={evt} />)
        )}
      </div>
    </div>
  )
}

export default EventsPage
