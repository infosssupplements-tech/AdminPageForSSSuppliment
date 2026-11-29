import { ExternalLink, FileText } from "lucide-react"

export function ApiReferencePage() {
  return (
    <section className="flex flex-col gap-5">
      <div className="flex flex-col gap-3 rounded-xl border border-border bg-card p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <FileText aria-hidden="true" className="size-5" />
          </div>
          <div>
            <h1 className="text-xl font-semibold text-foreground">Database &amp; API Reference</h1>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              Browse the database structure, admin endpoints, authentication notes, and request examples.
            </p>
          </div>
        </div>
        <a
          href="/database-api-and-endpoints.txt"
          target="_blank"
          rel="noreferrer"
          className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          Open raw reference
          <ExternalLink aria-hidden="true" className="size-4" />
        </a>
      </div>

      <iframe
        title="Database and API reference document"
        src="/database-api-and-endpoints.txt"
        className="min-h-[65vh] w-full rounded-xl border border-border bg-background"
      />
    </section>
  )
}
