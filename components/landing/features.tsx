const features = [
  {
    icon: '\u26A1',
    title: 'Lightning Fast',
    description: 'Optimized for speed at every layer. Your users will feel the difference instantly.',
  },
  {
    icon: '\uD83D\uDD12',
    title: 'Secure by Default',
    description: 'Enterprise-grade security built in from day one. SOC 2 compliant and fully encrypted.',
  },
  {
    icon: '\uD83D\uDCC8',
    title: 'Analytics Built In',
    description: 'Real-time dashboards and insights to help you understand your users and grow.',
  },
  {
    icon: '\uD83C\uDF0D',
    title: 'Global Scale',
    description: 'Deploy to the edge in seconds. Low latency for users everywhere around the world.',
  },
  {
    icon: '\uD83E\uDDE9',
    title: 'Extensible',
    description: 'A powerful plugin system and API that lets you customize every aspect of the platform.',
  },
  {
    icon: '\uD83E\uDD1D',
    title: 'Team Collaboration',
    description: 'Built for teams of all sizes with roles, permissions, and real-time collaboration.',
  },
]

export default function Features() {
  return (
    <section id="features" className="border-t border-foreground/10 bg-foreground/[0.02] py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Everything you need
          </h2>
          <p className="mt-4 text-lg text-foreground/60">
            Powerful features to help you build, launch, and scale your product.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-lg border border-foreground/10 bg-background p-6 transition-shadow hover:shadow-md"
            >
              <div className="mb-4 text-3xl">{feature.icon}</div>
              <h3 className="mb-2 text-lg font-semibold text-foreground">{feature.title}</h3>
              <p className="text-sm leading-relaxed text-foreground/60">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
