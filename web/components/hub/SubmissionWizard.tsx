"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft, ArrowRight, Check, Coffee, Code, Sparkles } from "lucide-react"
import { Button, Input, Textarea } from "@/components/ui"
import { useHub } from "@/lib/hub/store"
import { regions } from "@/lib/hub/mock-data"
import type { EventType } from "@/lib/hub/types"
import { cn } from "@/lib/cn"

const typeOptions: { value: EventType; label: string; icon: typeof Coffee; description: string }[] = [
  { value: "cafe", label: "Cursor Cafe", icon: Coffee, description: "Casual coffee meetup for local builders" },
  { value: "hackathon", label: "Hackathon", icon: Code, description: "Multi-hour build sprint with Cursor agents" },
  { value: "other", label: "Meetup", icon: Sparkles, description: "Talk, workshop, or community gathering" },
]

const countryFlags: Record<string, string> = {
  Romania: "🇷🇴",
  "United States": "🇺🇸",
  Portugal: "🇵🇹",
  Japan: "🇯🇵",
  India: "🇮🇳",
  France: "🇫🇷",
  Mexico: "🇲🇽",
  "United Kingdom": "🇬🇧",
  Singapore: "🇸🇬",
  UAE: "🇦🇪",
  Germany: "🇩🇪",
}

interface FormData {
  type: EventType | null
  title: string
  date: string
  city: string
  region: string
  country: string
  countryFlag: string
  description: string
  expectedSize: string
  lumaUrl: string
}

const initialForm: FormData = {
  type: null,
  title: "",
  date: "",
  city: "",
  region: "Europe",
  country: "",
  countryFlag: "",
  description: "",
  expectedSize: "",
  lumaUrl: "",
}

const stepLabels = ["Event type", "When & where", "Details", "Luma link", "Review"]

export const SubmissionWizard = () => {
  const router = useRouter()
  const { submitEvent, currentMember } = useHub()
  const [step, setStep] = useState(0)
  const [form, setForm] = useState<FormData>(initialForm)
  const [submitted, setSubmitted] = useState(false)

  const update = (patch: Partial<FormData>) => setForm((f) => ({ ...f, ...patch }))

  const canProceed = (): boolean => {
    if (step === 0) return form.type !== null
    if (step === 1) return Boolean(form.title && form.date && form.city && form.region)
    if (step === 2) return Boolean(form.description && form.expectedSize && form.country)
    if (step === 3) return Boolean(form.lumaUrl)
    return true
  }

  const handleCountryChange = (country: string) => {
    update({
      country,
      countryFlag: countryFlags[country] ?? "🌍",
    })
  }

  const handleSubmit = () => {
    if (!form.type || !currentMember) return
    submitEvent({
      title: form.title,
      type: form.type,
      date: form.date,
      city: form.city,
      region: form.region,
      country: form.country,
      countryFlag: form.countryFlag || "🌍",
      description: form.description,
      expectedSize: parseInt(form.expectedSize, 10) || 30,
      lumaUrl: form.lumaUrl,
    })
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-positive/30 bg-positive/10">
          <Check className="h-5 w-5 text-positive" aria-hidden />
        </div>
        <h2 className="text-lg font-medium text-foreground">Event submitted!</h2>
        <p className="mt-2 max-w-sm text-sm text-muted">
          Your event is pending review. You&apos;ll see updates in My Events.
        </p>
        <div className="mt-6 flex gap-2">
          <Button variant="secondary" onClick={() => router.push("/hub/submissions")} className="w-auto px-4">
            View submissions
          </Button>
          <Button onClick={() => router.push("/hub")} className="w-auto px-4">
            Back to hub
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-lg">
      <div className="mb-8">
        <p className="text-[10px] font-medium uppercase tracking-wide text-dim">
          Step {step + 1} of {stepLabels.length} — {stepLabels[step]}
        </p>
        <div className="mt-3 flex gap-1.5">
          {stepLabels.map((_, i) => (
            <div
              key={i}
              className={cn("h-1 flex-1 rounded-full", i <= step ? "bg-primary" : "bg-border")}
              aria-hidden
            />
          ))}
        </div>
      </div>

      {step === 0 && (
        <div className="flex flex-col gap-3">
          <h2 className="text-base font-medium text-foreground">What type of event are you hosting?</h2>
          {typeOptions.map((opt) => {
            const Icon = opt.icon
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => update({ type: opt.value })}
                className={cn(
                  "flex items-start gap-3 rounded-lg border p-4 text-left transition-colors",
                  form.type === opt.value
                    ? "border-primary/40 bg-primary/10"
                    : "border-border bg-surface-card hover:border-[#333]"
                )}
              >
                <Icon className="mt-0.5 h-4 w-4 shrink-0 text-primary-strong" aria-hidden />
                <div>
                  <p className="text-sm font-medium text-foreground">{opt.label}</p>
                  <p className="mt-0.5 text-xs text-muted">{opt.description}</p>
                </div>
              </button>
            )
          })}
        </div>
      )}

      {step === 1 && (
        <div className="flex flex-col gap-4">
          <h2 className="text-base font-medium text-foreground">When and where?</h2>
          <label className="flex flex-col gap-1.5">
            <span className="text-xs text-dim">Event title</span>
            <Input
              value={form.title}
              onChange={(e) => update({ title: e.target.value })}
              placeholder="Cursor Cafe Bucharest"
            />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-xs text-dim">Date</span>
            <Input
              type="date"
              value={form.date}
              onChange={(e) => update({ date: e.target.value })}
            />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-xs text-dim">City</span>
            <Input
              value={form.city}
              onChange={(e) => update({ city: e.target.value })}
              placeholder="Bucharest"
            />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-xs text-dim">Region</span>
            <select
              value={form.region}
              onChange={(e) => update({ region: e.target.value })}
              className="h-[27px] w-full rounded-md border border-border bg-surface-editor px-[0.55rem] text-xs text-muted focus:outline-none focus:ring-1 focus:ring-border"
            >
              {regions.filter((r) => r !== "All").map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </label>
        </div>
      )}

      {step === 2 && (
        <div className="flex flex-col gap-4">
          <h2 className="text-base font-medium text-foreground">Event details</h2>
          <label className="flex flex-col gap-1.5">
            <span className="text-xs text-dim">Country</span>
            <select
              value={form.country}
              onChange={(e) => handleCountryChange(e.target.value)}
              className="h-[27px] w-full rounded-md border border-border bg-surface-editor px-[0.55rem] text-xs text-muted focus:outline-none focus:ring-1 focus:ring-border"
            >
              <option value="">Select country</option>
              {Object.keys(countryFlags).map((c) => (
                <option key={c} value={c}>
                  {countryFlags[c]} {c}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-xs text-dim">Description</span>
            <Textarea
              value={form.description}
              onChange={(e) => update({ description: e.target.value })}
              placeholder="Tell the community what to expect..."
              rows={4}
            />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-xs text-dim">Expected attendance</span>
            <Input
              type="number"
              min={5}
              value={form.expectedSize}
              onChange={(e) => update({ expectedSize: e.target.value })}
              placeholder="40"
            />
          </label>
        </div>
      )}

      {step === 3 && (
        <div className="flex flex-col gap-4">
          <h2 className="text-base font-medium text-foreground">Luma event link</h2>
          <p className="text-xs text-muted">
            Create your event on Luma first, then paste the URL here for community RSVP.
          </p>
          <label className="flex flex-col gap-1.5">
            <span className="text-xs text-dim">Luma URL</span>
            <Input
              type="url"
              value={form.lumaUrl}
              onChange={(e) => update({ lumaUrl: e.target.value })}
              placeholder="https://lu.ma/your-event"
            />
          </label>
        </div>
      )}

      {step === 4 && (
        <div className="flex flex-col gap-4">
          <h2 className="text-base font-medium text-foreground">Review your submission</h2>
          <div className="rounded-lg border border-border bg-surface-card p-4 text-sm">
            <dl className="flex flex-col gap-2">
              <div className="flex justify-between">
                <dt className="text-dim">Type</dt>
                <dd className="text-foreground capitalize">{form.type}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-dim">Title</dt>
                <dd className="text-foreground">{form.title}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-dim">Date</dt>
                <dd className="text-foreground">{form.date}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-dim">Location</dt>
                <dd className="text-foreground">
                  {form.city}, {form.country} {form.countryFlag}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-dim">Expected size</dt>
                <dd className="text-foreground">{form.expectedSize}</dd>
              </div>
              <div>
                <dt className="text-dim">Description</dt>
                <dd className="mt-1 text-muted">{form.description}</dd>
              </div>
            </dl>
          </div>
        </div>
      )}

      <div className="mt-8 flex justify-between gap-2">
        <Button
          type="button"
          variant="ghost"
          onClick={() => (step === 0 ? router.push("/hub/events") : setStep((s) => s - 1))}
          className="gap-1"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
          {step === 0 ? "Cancel" : "Back"}
        </Button>
        {step < stepLabels.length - 1 ? (
          <Button type="button" onClick={() => setStep((s) => s + 1)} disabled={!canProceed()} className="gap-1">
            Next
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Button>
        ) : (
          <Button type="button" onClick={handleSubmit} disabled={!canProceed()} className="gap-1">
            Submit for review
            <Check className="h-3.5 w-3.5" aria-hidden />
          </Button>
        )}
      </div>
    </div>
  )
}
