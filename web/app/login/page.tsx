"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button, Input } from "@/components/ui"
import { HubProvider, useHub } from "@/lib/hub/store"

const QUICK_USERS = [
  { name: "Ben Lang", email: "ben@cursor.com", role: "Community Lead" },
  { name: "James Howe", email: "james@example.com", role: "Ambassador" },
]

const LoginForm = () => {
  const router = useRouter()
  const { session, login, loginAsVisitor } = useHub()
  const [email, setEmail] = useState("")
  const [error, setError] = useState("")

  useEffect(() => {
    if (session) {
      router.replace("/hub")
    }
  }, [session, router])

  const handleLogin = (loginEmail?: string) => {
    const value = (loginEmail ?? email).trim()
    if (!value) {
      setError("Enter your email to continue")
      return
    }
    setError("")
    const { member, isRecognized } = login(value)
    if (member && !isRecognized) return
    if (member) {
      router.push("/welcome")
      return
    }
    router.push("/hub")
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleLogin()
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-6">
      <div className="w-full max-w-sm">
        <Link href="/" className="mb-8 inline-block text-xs text-dim hover:text-muted">
          ← Back to home
        </Link>
        <h1 className="text-xl font-medium text-foreground">Sign in to Community Hub</h1>
        <p className="mt-2 text-sm text-muted">
          Use your ambassador or team email, or browse as a visitor.
        </p>

        <div className="mt-8 flex flex-col gap-3">
          <label className="flex flex-col gap-1.5">
            <span className="text-xs text-dim">Email</span>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="you@example.com"
              aria-label="Email address"
            />
          </label>
          {error && <p className="text-xs text-negative">{error}</p>}
          <Button type="button" onClick={() => handleLogin()} className="w-full py-2.5">
            Continue
          </Button>
        </div>

        <div className="mt-6">
          <p className="mb-2 text-[10px] font-medium uppercase tracking-wide text-dim">Quick fill (demo)</p>
          <div className="flex flex-col gap-2">
            {QUICK_USERS.map((user) => (
              <button
                key={user.email}
                type="button"
                onClick={() => {
                  setEmail(user.email)
                  handleLogin(user.email)
                }}
                className="flex items-center justify-between rounded-lg border border-border bg-surface-card px-3 py-2.5 text-left transition-colors hover:border-primary/30 hover:bg-primary/5"
              >
                <div>
                  <p className="text-sm text-foreground">{user.name}</p>
                  <p className="text-[11px] text-muted">{user.email}</p>
                </div>
                <span className="text-[10px] text-dim">{user.role}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 border-t border-border pt-6">
          <button
            type="button"
            onClick={() => {
              loginAsVisitor()
              router.push("/hub")
            }}
            className="w-full rounded-md border border-border bg-surface-elevated px-3 py-2.5 text-xs text-muted transition-colors hover:text-foreground"
          >
            Browse as visitor
          </button>
        </div>
      </div>
    </div>
  )
}

const LoginPage = () => (
  <HubProvider>
    <LoginForm />
  </HubProvider>
)

export default LoginPage
