"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { SubmissionWizard } from "@/components/hub/SubmissionWizard"
import { useHub } from "@/lib/hub/store"

const SubmitEventPage = () => {
  const router = useRouter()
  const { isAmbassador, session } = useHub()

  useEffect(() => {
    if (!session) {
      router.replace("/login")
      return
    }
    if (!isAmbassador) {
      router.replace("/hub/events")
    }
  }, [session, isAmbassador, router])

  if (!isAmbassador) return null

  return (
    <div className="p-6 lg:p-8">
      <h1 className="mb-2 text-xl font-medium text-foreground">Submit an event</h1>
      <p className="mb-8 text-sm text-muted">
        Propose a new community event for review by the Cursor team.
      </p>
      <SubmissionWizard />
    </div>
  )
}

export default SubmitEventPage
