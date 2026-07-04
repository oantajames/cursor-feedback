"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowRight, Check, Globe, Users, Calendar } from "lucide-react"
import { Button } from "@/components/ui"
import { MemberAvatar } from "./MemberAvatar"
import { RoleBadge } from "./RoleBadge"
import { useHub } from "@/lib/hub/store"
import { cn } from "@/lib/cn"

const steps = [
  {
    id: "welcome",
    title: "Welcome to the Community Hub",
    description: "Your home base for Cursor community events, ambassadors, and global meetups.",
    icon: Globe,
  },
  {
    id: "discover",
    title: "Discover events worldwide",
    description: "Browse cafes, hackathons, and meetups. RSVP on Luma and connect with builders near you.",
    icon: Calendar,
  },
  {
    id: "community",
    title: "Meet the ambassadors",
    description: "Explore the directory, follow leaderboards, and see who's building the community in your region.",
    icon: Users,
  },
]

export const WelcomeSequence = () => {
  const router = useRouter()
  const { currentMember, markOnboardingSeen, isAmbassador, isCommunityLead } = useHub()
  const [step, setStep] = useState(0)

  const handleNext = () => {
    if (step < steps.length) {
      setStep((s) => s + 1)
      return
    }
    if (currentMember) {
      markOnboardingSeen(currentMember.id)
    }
    router.push("/hub")
  }

  const handleSkip = () => {
    if (currentMember) {
      markOnboardingSeen(currentMember.id)
    }
    router.push("/hub")
  }

  const isFinal = step === steps.length
  const current = steps[step]
  const Icon = current?.icon ?? Check

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-6">
      <div className="w-full max-w-md">
        <div className="mb-8 flex justify-center gap-2">
          {[...steps, { id: "done" }].map((s, i) => (
            <div
              key={s.id}
              className={cn(
                "h-1 flex-1 rounded-full transition-colors",
                i <= step ? "bg-primary" : "bg-border"
              )}
              aria-hidden
            />
          ))}
        </div>

        {!isFinal && current && (
          <div className="text-center">
            <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-primary/30 bg-primary/10">
              <Icon className="h-6 w-6 text-primary-strong" aria-hidden />
            </div>
            <h1 className="text-xl font-medium text-foreground">{current.title}</h1>
            <p className="mt-3 text-sm text-muted">{current.description}</p>
          </div>
        )}

        {isFinal && currentMember && (
          <div className="text-center">
            <MemberAvatar member={currentMember} size="lg" className="mx-auto" />
            <h1 className="mt-4 text-xl font-medium text-foreground">You&apos;re all set, {currentMember.name.split(" ")[0]}!</h1>
            <div className="mt-2 flex items-center justify-center gap-2">
              <RoleBadge role={currentMember.role} />
              <span className="text-xs text-muted">
                {currentMember.city}, {currentMember.countryFlag}
              </span>
            </div>
            <p className="mt-4 text-sm text-muted">
              {isCommunityLead && "You have full admin access — review submissions, view analytics, and manage the community."}
              {isAmbassador && !isCommunityLead && "As an ambassador, you can submit events, track your submissions, and build your profile."}
              {!isAmbassador && !isCommunityLead && "Browse events, explore the directory, and connect with the global Cursor community."}
            </p>
          </div>
        )}

        <div className="mt-10 flex flex-col gap-2">
          <Button
            type="button"
            onClick={handleNext}
            className="w-full gap-2 py-2.5"
            aria-label={isFinal ? "Enter the hub" : "Continue onboarding"}
          >
            {isFinal ? "Enter the Hub" : "Continue"}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Button>
          {!isFinal && (
            <button
              type="button"
              onClick={handleSkip}
              className="py-2 text-xs text-dim transition-colors hover:text-muted"
            >
              Skip onboarding
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
