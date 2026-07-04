export type Role = "visitor" | "ambassador" | "team" | "community-lead"

export type EventType = "cafe" | "hackathon" | "other"

export type SubmissionStatus = "pending" | "approved" | "declined"

export interface SocialLink {
  id: string
  label: string
  href: string
}

export interface MemberStats {
  eventsHosted: number
  attendeesReached: number
  longestStreak: number
  regions: number
}

export interface Achievement {
  id: string
  name: string
  description: string
  icon: string
}

export interface Member {
  id: string
  name: string
  handle: string
  initials: string
  email?: string
  avatarUrl?: string
  role: Role
  region: string
  city: string
  country: string
  countryFlag: string
  joinedDaysAgo: number
  latitude: number
  longitude: number
  title?: string
  social?: SocialLink[]
  stats: MemberStats
  achievements: Achievement[]
}

export interface CommunityEvent {
  id: string
  title: string
  type: EventType
  date: string
  city: string
  region: string
  country: string
  countryFlag: string
  hostId: string
  description: string
  expectedSize: number
  lumaUrl: string
  isPast: boolean
  recapImages?: string[]
  attendeeIds?: string[]
}

export interface EventSubmission {
  id: string
  memberId: string
  status: SubmissionStatus
  reviewerNote?: string
  submittedAt: string
  title: string
  type: EventType
  date: string
  city: string
  region: string
  country: string
  countryFlag: string
  description: string
  expectedSize: number
  lumaUrl: string
}

export interface PulseEntry {
  id: string
  memberId?: string
  action: string
  detail: string
  timestamp: string
}

export interface Session {
  email: string
  memberId: string | null
  role: Role
}

export interface HubState {
  session: Session | null
  submissions: EventSubmission[]
  onboardingSeen: string[]
}
