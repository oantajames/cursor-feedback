import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-8">
      <h1 className="text-lg font-medium text-foreground">Cursor Feedback</h1>
      <p className="max-w-md text-center text-sm text-muted">
        Next.js app foundation with a Tailwind design system extracted from the
        vanilla prototype.
      </p>
      <Link
        href="/design-system"
        className="rounded-full border border-primary/50 bg-primary/15 px-4 py-2 text-sm text-primary-strong transition-colors hover:bg-primary/25"
      >
        Open design system
      </Link>
    </main>
  );
}
