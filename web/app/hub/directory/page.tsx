"use client"

import { useMemo, useState } from "react"
import { Globe } from "@/components/hub/Globe"
import { Leaderboard } from "@/components/hub/Leaderboard"
import { MemberAvatar } from "@/components/hub/MemberAvatar"
import { RoleBadge } from "@/components/hub/RoleBadge"
import { Input, Tab } from "@/components/ui"
import { regions } from "@/lib/hub/mock-data"
import { useHub } from "@/lib/hub/store"
import Link from "next/link"
import { cn } from "@/lib/cn"

const DirectoryPage = () => {
  const { members } = useHub()
  const [tab, setTab] = useState<"directory" | "leaderboard">("directory")
  const [search, setSearch] = useState("")
  const [regionFilter, setRegionFilter] = useState("All")

  const filtered = useMemo(() => {
    return members.filter((m) => {
      if (regionFilter !== "All" && m.region !== regionFilter) return false
      if (!search.trim()) return true
      const q = search.toLowerCase()
      return (
        m.name.toLowerCase().includes(q) ||
        m.handle.toLowerCase().includes(q) ||
        m.city.toLowerCase().includes(q) ||
        m.country.toLowerCase().includes(q)
      )
    })
  }, [members, search, regionFilter])

  const globePoints = filtered.map((m) => ({
    latitude: m.latitude,
    longitude: m.longitude,
    label: m.name,
  }))

  return (
    <div className="p-6 lg:p-8">
      <h1 className="text-xl font-medium text-foreground">Directory</h1>
      <p className="mt-1 text-sm text-muted">Find ambassadors and community leaders worldwide.</p>

      <div className="mt-6 flex gap-1 border-b border-border" role="tablist">
        <Tab active={tab === "directory"} onClick={() => setTab("directory")}>
          Members
        </Tab>
        <Tab active={tab === "leaderboard"} onClick={() => setTab("leaderboard")}>
          Leaderboard
        </Tab>
      </div>

      {tab === "directory" && (
        <>
          <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-start">
            <div className="flex-1">
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name, handle, or city..."
                aria-label="Search members"
                className="mb-4"
              />
              <div className="mb-4 flex flex-wrap gap-1.5">
                {regions.map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRegionFilter(r)}
                    className={cn(
                      "rounded-full border px-2.5 py-1 text-[11px] transition-colors",
                      regionFilter === r
                        ? "border-primary/40 bg-primary/15 text-primary-strong"
                        : "border-border bg-surface-elevated text-muted hover:text-foreground"
                    )}
                  >
                    {r}
                  </button>
                ))}
              </div>

              <p className="mb-3 text-xs text-dim">{filtered.length} member{filtered.length !== 1 ? "s" : ""}</p>

              <div className="flex flex-col gap-2">
                {filtered.map((member) => (
                  <Link
                    key={member.id}
                    href={`/hub/members/${member.handle}`}
                    className="flex items-center gap-3 rounded-lg border border-border bg-surface-card p-3 transition-colors hover:border-[#333]"
                  >
                    <MemberAvatar member={member} size="md" />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-foreground">{member.name}</span>
                        <RoleBadge role={member.role} />
                      </div>
                      <p className="text-xs text-muted">
                        @{member.handle} · {member.city}, {member.countryFlag}
                      </p>
                    </div>
                    <div className="shrink-0 text-right text-[10px] text-dim">
                      <p>{member.stats.eventsHosted} events</p>
                      <p>{member.stats.attendeesReached} reach</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="flex justify-center lg:sticky lg:top-6">
              <Globe points={globePoints} size={280} />
            </div>
          </div>
        </>
      )}

      {tab === "leaderboard" && (
        <div className="mt-6">
          <Leaderboard members={members} />
        </div>
      )}
    </div>
  )
}

export default DirectoryPage
