import { ArrowUp, Gift, Mic, Search } from "lucide-react";
import Link from "next/link";
import {
  Avatar,
  Badge,
  Banner,
  Button,
  Card,
  Chip,
  IconButton,
  Input,
  SectionLabel,
  Tab,
  Textarea,
  WindowLink,
} from "@/components/ui";

function ShowcaseSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-b border-border pb-10">
      <h2 className="mb-5 text-sm font-medium text-foreground">{title}</h2>
      {children}
    </section>
  );
}

function ColorSwatch({ name, className }: { name: string; className: string }) {
  return (
    <div className="flex flex-col gap-2">
      <div className={`h-14 w-full rounded-lg border border-border ${className}`} />
      <span className="text-[10px] text-dim">{name}</span>
    </div>
  );
}

export default function DesignSystemPage() {
  return (
    <div className="min-h-full bg-background">
      <header className="sticky top-0 z-10 border-b border-border bg-surface-panel px-6 py-4">
        <div className="mx-auto flex max-w-4xl items-center justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-[0.08em] text-dim">
              Cursor Feedback
            </p>
            <h1 className="text-lg font-medium text-foreground">Design System</h1>
          </div>
          <Link href="/" className="text-xs text-muted hover:text-foreground">
            Home
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-4xl space-y-10 px-6 py-10">
        <ShowcaseSection title="Colors">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <ColorSwatch name="background" className="bg-background" />
            <ColorSwatch name="surface.panel" className="bg-surface-panel" />
            <ColorSwatch name="surface.elevated" className="bg-surface-elevated" />
            <ColorSwatch name="surface.editor" className="bg-surface-editor" />
            <ColorSwatch name="surface.card" className="bg-surface-card" />
            <ColorSwatch name="primary" className="bg-primary" />
            <ColorSwatch name="primary.strong" className="bg-primary-strong" />
            <ColorSwatch name="accent.grind" className="bg-accent-grind" />
            <ColorSwatch name="positive" className="bg-positive" />
            <ColorSwatch name="negative" className="bg-negative" />
            <ColorSwatch name="agents.pill" className="bg-agents-pill" />
            <ColorSwatch name="border" className="bg-border" />
          </div>
        </ShowcaseSection>

        <ShowcaseSection title="Typography">
          <div className="space-y-3">
            <p className="text-[10px] uppercase tracking-[0.08em] text-dim">
              Section label — 10px uppercase
            </p>
            <p className="text-xs text-muted">Body small — 12px muted</p>
            <p className="text-sm text-foreground">Body — 14px foreground</p>
            <p className="text-lg font-medium text-foreground">
              Heading — 18px medium
            </p>
          </div>
        </ShowcaseSection>

        <ShowcaseSection title="Buttons">
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="primary">Build</Button>
            <Button variant="primary" disabled>
              Build
            </Button>
            <Button variant="secondary">New Agent</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="update">Update</Button>
          </div>
        </ShowcaseSection>

        <ShowcaseSection title="Chips and badges">
          <div className="flex flex-wrap items-center gap-3">
            <Chip variant="model">Codex 5.3 High</Chip>
            <Chip variant="mode">Grind</Chip>
            <Chip variant="plan">4 phases</Chip>
            <Chip variant="context">Cafe Cursor</Chip>
            <Badge variant="new">New</Badge>
            <Badge variant="diff-plus">+148</Badge>
            <Badge variant="diff-minus">-19</Badge>
          </div>
        </ShowcaseSection>

        <ShowcaseSection title="Form controls">
          <div className="grid max-w-md gap-4">
            <Input type="search" placeholder="Search agents" aria-label="Search agents" />
            <Card variant="composer">
              <Textarea
                variant="composer"
                rows={3}
                placeholder="Plan, Build, / for skills, @ for context"
                aria-label="Agent prompt"
              />
              <div className="mt-2 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <IconButton variant="tool" aria-label="Add attachment">
                    +
                  </IconButton>
                  <Chip variant="model">Opus 4.8 1M High</Chip>
                </div>
                <IconButton variant="ghost" aria-label="Voice input">
                  <Mic className="h-4 w-4" />
                </IconButton>
              </div>
            </Card>
          </div>
        </ShowcaseSection>

        <ShowcaseSection title="Cards">
          <div className="grid max-w-md gap-4">
            <Card variant="default">
              <p className="mb-2 text-xs text-foreground">Login registration onboarding</p>
              <div className="flex justify-between text-[10px] text-muted">
                <span>cursor/login-flow-demo</span>
                <span>now</span>
              </div>
            </Card>
            <Card variant="elevated">
              <p className="text-sm font-medium text-foreground">Implementation Plan</p>
              <p className="mt-2 text-xs text-muted">
                Structured plan before execution starts.
              </p>
            </Card>
          </div>
        </ShowcaseSection>

        <ShowcaseSection title="Navigation">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex gap-1 rounded-lg border border-border bg-surface-panel p-1">
              <Tab active>Chat</Tab>
              <Tab>Plan</Tab>
              <Tab>Progress</Tab>
            </div>
            <WindowLink variant="editor">Editor Window</WindowLink>
            <WindowLink variant="agents">Agents Window</WindowLink>
          </div>
        </ShowcaseSection>

        <ShowcaseSection title="Icon buttons">
          <div className="flex items-center gap-3">
            <IconButton variant="ghost" aria-label="Search">
              <Search className="h-3.5 w-3.5" />
            </IconButton>
            <IconButton variant="tool" aria-label="Attach">
              <span className="text-sm">+</span>
            </IconButton>
            <IconButton variant="send" aria-label="Send">
              <ArrowUp className="h-4 w-4" />
            </IconButton>
          </div>
        </ShowcaseSection>

        <ShowcaseSection title="Avatars and banners">
          <div className="grid max-w-md gap-4">
            <div className="flex items-center gap-3">
              <Avatar initials="JO" size="md" />
              <div>
                <p className="text-xs text-foreground">James Oanta</p>
                <p className="text-[10px] text-dim">Ultra Plan</p>
              </div>
            </div>
            <Banner variant="referral">
              <Gift className="h-3.5 w-3.5 shrink-0" aria-hidden />
              <span className="flex-1">Refer friends, earn up to $250</span>
            </Banner>
            <Banner variant="neutral">
              <span className="flex-1 text-muted">Neutral banner variant</span>
            </Banner>
          </div>
        </ShowcaseSection>

        <ShowcaseSection title="Section labels">
          <SectionLabel>Repositories</SectionLabel>
          <SectionLabel>Tasks</SectionLabel>
        </ShowcaseSection>
      </main>
    </div>
  );
}
