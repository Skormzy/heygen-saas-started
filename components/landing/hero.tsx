import Link from 'next/link'

export default function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
      <div className="grid items-center gap-12 md:grid-cols-2">
        <div>
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl">
            Because the only thing that should be aging is wine, not your receivables
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-foreground/60">
            The all-in-one platform that helps teams ship beautiful products with confidence.
            Streamline your workflow and focus on what matters most.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/signup"
              className="inline-flex items-center justify-center rounded-md bg-foreground px-6 py-3 text-sm font-medium text-background transition-colors hover:bg-foreground/90"
            >
              Get started free
            </Link>
            <a
              href="#features"
              className="inline-flex items-center justify-center rounded-md border border-foreground/20 px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-foreground/5"
            >
              Learn more
            </a>
          </div>
        </div>

        <div className="flex items-center justify-center">
          <div className="h-64 w-full rounded-2xl bg-gradient-to-br from-foreground/5 via-foreground/10 to-foreground/5 md:h-80" />
        </div>
      </div>
    </section>
  )
}
