"use client"

import Link from "next/link"
import { Globe } from "@/components/hub/Globe"
import { HeadlineStats } from "@/components/hub/HeadlineStats"
import { GroupedEventList } from "@/components/hub/GroupedEventList"
import { SpotlightCard } from "@/components/hub/SpotlightCard"
import { PulseFeed } from "@/components/hub/PulseFeed"
import { useHub } from "@/lib/hub/store"
import { getAmbassadors } from "@/lib/hub/mock-data"

const HubHomePage = () => {
  const { getAllUpcomingEvents, pulseEntries, members } = useHub()
  const upcoming = getAllUpcomingEvents().slice(0, 6)
  const spotlight = getAmbassadors().sort((a, b) => b.stats.eventsHosted - a.stats.eventsHosted)[0]
  const globePoints = members.map((m) => ({
    latitude: m.latitude,
    longitude: m.longitude,
    label: m.name,
  }))

  return (
    <div className="p-6 lg:p-8">
      <section className="mb-10 flex flex-col items-center gap-8 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <h1 className="text-2xl font-medium text-foreground">Cursor Community</h1>
          <p className="mt-2 max-w-md text-sm text-muted">
            Builders worldwide hosting cafes, hackathons, and meetups. Join the movement.
          </p>
          <HeadlineStats className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-4 lg:grid-cols-2" />
        </div>
        <Globe points={globePoints} size={320} className="mx-auto lg:mx-0" />
      </section>

      <div className="grid gap-8 lg:grid-cols-3">
        <section className="lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-medium text-foreground">Upcoming events</h2>
            <Link href="/hub/events" className="text-xs text-primary-strong hover:underline">
              View all
            </Link>
          </div>
          <GroupedEventList events={upcoming} />
        </section>

        <aside className="flex flex-col gap-6">
          {spotlight && <SpotlightCard member={spotlight} />}
          <section>
            <h2 className="mb-3 text-sm font-medium text-foreground">Community pulse</h2>
            <PulseFeed entries={pulseEntries.slice(0, 5)} />
          </section>
        </aside>
      </div>
    </div>
  )
}

export default HubHomePage
