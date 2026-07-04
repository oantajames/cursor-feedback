"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  ArrowLeft,
  Home,
  Calendar,
  Users,
  FileText,
  CheckSquare,
  LayoutDashboard,
  User,
  LogOut,
  RotateCcw,
} from "lucide-react"
import { MemberAvatar } from "./MemberAvatar"
import { RoleBadge } from "./RoleBadge"
import { useHub } from "@/lib/hub/store"
import { cn } from "@/lib/cn"

interface NavItem {
  href: string
  label: string
  icon: typeof Home
  roles?: ("ambassador" | "team" | "community-lead" | "visitor")[]
}

const communityNav: NavItem[] = [
  { href: "/hub", label: "Home", icon: Home },
  { href: "/hub/events", label: "Events", icon: Calendar },
  { href: "/hub/directory", label: "Directory", icon: Users },
]

const youNav: NavItem[] = [
  { href: "/hub/submissions", label: "My Events", icon: FileText, roles: ["ambassador"] },
  { href: "/hub/members", label: "Profile", icon: User, roles: ["ambassador", "team", "community-lead"] },
]

const adminNav: NavItem[] = [
  { href: "/hub/review", label: "Review", icon: CheckSquare, roles: ["team", "community-lead"] },
  { href: "/hub/dashboard", label: "Dashboard", icon: LayoutDashboard, roles: ["community-lead"] },
]

const NavLink = ({ item }: { item: NavItem }) => {
  const pathname = usePathname()
  const isActive = pathname === item.href || (item.href !== "/hub" && pathname.startsWith(item.href))
  const Icon = item.icon

  return (
    <Link
      href={item.href === "/hub/members" ? "/hub/members/me" : item.href}
      className={cn(
        "flex items-center gap-2.5 rounded-md px-2.5 py-2 text-xs transition-colors",
        isActive
          ? "bg-white/[0.06] text-foreground"
          : "text-muted hover:bg-white/[0.04] hover:text-foreground"
      )}
    >
      <Icon className="h-4 w-4 shrink-0" aria-hidden />
      {item.label}
    </Link>
  )
}

const filterByRole = (items: NavItem[], role: string) => {
  return items.filter((item) => !item.roles || item.roles.includes(role as NavItem["roles"] extends (infer R)[] | undefined ? R : never))
}

export const HubSidebar = () => {
  const pathname = usePathname()
  const { session, currentMember, logout, resetDemoData, isAmbassador, isTeamOrLead, isCommunityLead } = useHub()
  const role = session?.role ?? "visitor"

  const youItems = filterByRole(youNav, role).map((item) => {
    if (item.href === "/hub/members" && currentMember) {
      return { ...item, href: `/hub/members/${currentMember.handle}` }
    }
    return item
  })

  const adminItems = filterByRole(adminNav, role)

  return (
    <aside className="flex h-full w-56 shrink-0 flex-col border-r border-border bg-surface-panel">
      <div className="p-3">
        <Link
          href="/"
          className="flex items-center gap-2 rounded-md px-2 py-1.5 text-xs text-muted transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
          Back
        </Link>
      </div>

      <nav className="flex-1 overflow-y-auto px-3">
        <p className="mb-1.5 px-2.5 text-[10px] font-medium uppercase tracking-wide text-dim">Community</p>
        <div className="mb-4 flex flex-col gap-0.5">
          {communityNav.map((item) => (
            <NavLink key={item.href} item={item} />
          ))}
        </div>

        {(isAmbassador || youItems.length > 0) && youItems.length > 0 && (
          <>
            <p className="mb-1.5 px-2.5 text-[10px] font-medium uppercase tracking-wide text-dim">You</p>
            <div className="mb-4 flex flex-col gap-0.5">
              {youItems.map((item) => (
                <NavLink key={item.label} item={item} />
              ))}
            </div>
          </>
        )}

        {adminItems.length > 0 && (
          <>
            <p className="mb-1.5 px-2.5 text-[10px] font-medium uppercase tracking-wide text-dim">Admin</p>
            <div className="mb-4 flex flex-col gap-0.5">
              {adminItems.map((item) => (
                <NavLink key={item.href} item={item} />
              ))}
            </div>
          </>
        )}
      </nav>

      <div className="border-t border-border p-3">
        {session ? (
          <div className="mb-2 flex items-center gap-2 rounded-md p-2">
            {currentMember ? (
              <>
                <MemberAvatar member={currentMember} size="sm" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-medium text-foreground">{currentMember.name}</p>
                  <RoleBadge role={currentMember.role} />
                </div>
              </>
            ) : (
              <p className="text-xs text-muted">Visitor</p>
            )}
          </div>
        ) : (
          <Link
            href="/login"
            className="mb-2 block rounded-md border border-border bg-surface-elevated px-3 py-2 text-center text-xs text-muted hover:text-foreground"
          >
            Sign in
          </Link>
        )}
        <div className="flex gap-1">
          {session && (
            <button
              type="button"
              onClick={logout}
              className="flex flex-1 items-center justify-center gap-1 rounded-md px-2 py-1.5 text-[10px] text-dim hover:bg-white/[0.04] hover:text-foreground"
            >
              <LogOut className="h-3 w-3" aria-hidden />
              Sign out
            </button>
          )}
          <button
            type="button"
            onClick={resetDemoData}
            className="flex flex-1 items-center justify-center gap-1 rounded-md px-2 py-1.5 text-[10px] text-dim hover:bg-white/[0.04] hover:text-foreground"
            title="Reset demo data"
          >
            <RotateCcw className="h-3 w-3" aria-hidden />
            Reset
          </button>
        </div>
      </div>
    </aside>
  )
}
