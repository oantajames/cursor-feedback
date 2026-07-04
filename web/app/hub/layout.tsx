"use client"

import type { ReactNode } from "react"
import { HubSidebar } from "@/components/hub/HubSidebar"
import { HubProvider } from "@/lib/hub/store"

const HubLayout = ({ children }: { children: ReactNode }) => {
  return (
    <HubProvider>
      <div className="flex h-screen overflow-hidden bg-background">
        <HubSidebar />
        <main className="flex-1 overflow-y-auto">{children}</main>
      </div>
    </HubProvider>
  )
}

export default HubLayout
