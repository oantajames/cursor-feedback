"use client"

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react"
import {
  events as seedEvents,
  getMemberByEmail,
  getMemberById,
  members,
  pulseEntries as seedPulse,
  STORAGE_KEY,
} from "./mock-data"
import type {
  CommunityEvent,
  EventSubmission,
  Member,
  PulseEntry,
  Role,
  Session,
} from "./types"

interface HubContextValue {
  session: Session | null
  currentMember: Member | null
  members: Member[]
  events: CommunityEvent[]
  submissions: EventSubmission[]
  pulseEntries: PulseEntry[]
  onboardingSeen: string[]
  login: (email: string) => { member: Member | null; isRecognized: boolean }
  loginAsVisitor: () => void
  logout: () => void
  submitEvent: (data: Omit<EventSubmission, "id" | "memberId" | "status" | "submittedAt">) => void
  approveSubmission: (id: string, note?: string) => void
  declineSubmission: (id: string, note?: string) => void
  markOnboardingSeen: (memberId: string) => void
  resetDemoData: () => void
  getApprovedEvents: () => CommunityEvent[]
  getAllUpcomingEvents: () => CommunityEvent[]
  getAllPastEvents: () => CommunityEvent[]
  isAmbassador: boolean
  isTeamOrLead: boolean
  isCommunityLead: boolean
}

const HubContext = createContext<HubContextValue | null>(null)

interface PersistedState {
  session: Session | null
  submissions: EventSubmission[]
  onboardingSeen: string[]
}

const defaultPersisted: PersistedState = {
  session: null,
  submissions: [],
  onboardingSeen: [],
}

const loadState = (): PersistedState => {
  if (typeof window === "undefined") return defaultPersisted
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaultPersisted
    return { ...defaultPersisted, ...JSON.parse(raw) }
  } catch {
    return defaultPersisted
  }
}

const saveState = (state: PersistedState) => {
  if (typeof window === "undefined") return
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

const submissionToEvent = (sub: EventSubmission): CommunityEvent => ({
  id: `approved-${sub.id}`,
  title: sub.title,
  type: sub.type,
  date: sub.date,
  city: sub.city,
  region: sub.region,
  country: sub.country,
  countryFlag: sub.countryFlag,
  hostId: sub.memberId,
  description: sub.description,
  expectedSize: sub.expectedSize,
  lumaUrl: sub.lumaUrl,
  isPast: false,
  attendeeIds: [],
})

export const HubProvider = ({ children }: { children: ReactNode }) => {
  const [persisted, setPersisted] = useState<PersistedState>(defaultPersisted)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    const stored = loadState()
    queueMicrotask(() => {
      setPersisted(stored)
      setHydrated(true)
    })
  }, [])

  useEffect(() => {
    if (hydrated) saveState(persisted)
  }, [persisted, hydrated])

  const currentMember = useMemo(() => {
    if (!persisted.session?.memberId) return null
    return getMemberById(persisted.session.memberId)
  }, [persisted.session])

  const approvedEvents = useMemo(() => {
    return persisted.submissions
      .filter((s) => s.status === "approved")
      .map(submissionToEvent)
  }, [persisted.submissions])

  const allEvents = useMemo(() => {
    const seedIds = new Set(seedEvents.map((e) => e.id))
    const extra = approvedEvents.filter((e) => !seedIds.has(e.id))
    return [...seedEvents, ...extra]
  }, [approvedEvents])

  const login = useCallback((email: string) => {
    const member = getMemberByEmail(email)
    const session: Session = member
      ? { email: email.trim().toLowerCase(), memberId: member.id, role: member.role }
      : { email: email.trim().toLowerCase(), memberId: null, role: "visitor" as Role }
    setPersisted((prev) => ({ ...prev, session }))
    return { member, isRecognized: member !== null }
  }, [])

  const loginAsVisitor = useCallback(() => {
    const session: Session = { email: "visitor@guest.local", memberId: null, role: "visitor" }
    setPersisted((prev) => ({ ...prev, session }))
  }, [])

  const logout = useCallback(() => {
    setPersisted((prev) => ({ ...prev, session: null }))
  }, [])

  const submitEvent = useCallback(
    (data: Omit<EventSubmission, "id" | "memberId" | "status" | "submittedAt">) => {
      if (!persisted.session?.memberId) return
      const submission: EventSubmission = {
        ...data,
        id: `sub-${Date.now()}`,
        memberId: persisted.session.memberId,
        status: "pending",
        submittedAt: new Date().toISOString(),
      }
      setPersisted((prev) => ({
        ...prev,
        submissions: [...prev.submissions, submission],
      }))
    },
    [persisted.session]
  )

  const approveSubmission = useCallback((id: string, note?: string) => {
    setPersisted((prev) => ({
      ...prev,
      submissions: prev.submissions.map((s) =>
        s.id === id ? { ...s, status: "approved" as const, reviewerNote: note } : s
      ),
    }))
  }, [])

  const declineSubmission = useCallback((id: string, note?: string) => {
    setPersisted((prev) => ({
      ...prev,
      submissions: prev.submissions.map((s) =>
        s.id === id
          ? { ...s, status: "declined" as const, reviewerNote: note || "Not approved at this time." }
          : s
      ),
    }))
  }, [])

  const markOnboardingSeen = useCallback((memberId: string) => {
    setPersisted((prev) => ({
      ...prev,
      onboardingSeen: prev.onboardingSeen.includes(memberId)
        ? prev.onboardingSeen
        : [...prev.onboardingSeen, memberId],
    }))
  }, [])

  const resetDemoData = useCallback(() => {
    setPersisted(defaultPersisted)
    if (typeof window !== "undefined") localStorage.removeItem(STORAGE_KEY)
  }, [])

  const getApprovedEvents = useCallback(() => approvedEvents, [approvedEvents])

  const getAllUpcomingEvents = useCallback(
    () => allEvents.filter((e) => !e.isPast).sort((a, b) => a.date.localeCompare(b.date)),
    [allEvents]
  )

  const getAllPastEvents = useCallback(
    () => allEvents.filter((e) => e.isPast).sort((a, b) => b.date.localeCompare(a.date)),
    [allEvents]
  )

  const role = persisted.session?.role ?? "visitor"
  const isAmbassador = role === "ambassador"
  const isTeamOrLead = role === "team" || role === "community-lead"
  const isCommunityLead = role === "community-lead"

  const value: HubContextValue = {
    session: persisted.session,
    currentMember,
    members,
    events: allEvents,
    submissions: persisted.submissions,
    pulseEntries: seedPulse,
    onboardingSeen: persisted.onboardingSeen,
    login,
    loginAsVisitor,
    logout,
    submitEvent,
    approveSubmission,
    declineSubmission,
    markOnboardingSeen,
    resetDemoData,
    getApprovedEvents,
    getAllUpcomingEvents,
    getAllPastEvents,
    isAmbassador,
    isTeamOrLead,
    isCommunityLead,
  }

  return <HubContext.Provider value={value}>{children}</HubContext.Provider>
}

export const useHub = (): HubContextValue => {
  const ctx = useContext(HubContext)
  if (!ctx) throw new Error("useHub must be used within HubProvider")
  return ctx
}
