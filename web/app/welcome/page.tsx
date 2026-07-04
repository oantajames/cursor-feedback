"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { WelcomeSequence } from "@/components/hub/WelcomeSequence"
import { HubProvider, useHub } from "@/lib/hub/store"

const WelcomeGate = () => {
  const router = useRouter()
  const { session, currentMember, onboardingSeen } = useHub()

  useEffect(() => {
    if (!session) {
      router.replace("/login")
      return
    }
    if (!currentMember) {
      router.replace("/hub")
      return
    }
    if (onboardingSeen.includes(currentMember.id)) {
      router.replace("/hub")
    }
  }, [session, currentMember, onboardingSeen, router])

  if (!session || !currentMember) return null
  if (onboardingSeen.includes(currentMember.id)) return null

  return <WelcomeSequence />
}

const WelcomePage = () => (
  <HubProvider>
    <WelcomeGate />
  </HubProvider>
)

export default WelcomePage
