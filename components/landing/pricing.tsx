import Link from 'next/link'

const tiers = [
  {
    name: 'Free',
    price: '$0',
    period: '/month',
    description: 'Perfect for trying things out.',
    features: ['Up to 3 projects', '1 team member', 'Basic analytics', 'Community support'],
    cta: 'Get started',
    highlighted: false,
  },
  {
    name: 'Pro',
    price: '$29',
    period: '/month',
    description: 'For growing teams and businesses.',
    features: [
      'Unlimited projects',
      'Up to 10 team members',
      'Advanced analytics',
      'Priority support',
      'Custom integrations',
    ],
    cta: 'Start free trial',
    highlighted: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    description: 'For large-scale deployments.',
    features: [
      'Everything in Pro',
      'Unlimited team members',
      'Dedicated support',
      'SLA guarantee',
      'Custom contracts',
      'On-premise option',
    ],
    cta: 'Contact sales',
    highlighted: false,
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="border-t border-foreground/10 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Simple, transparent pricing
          </h2>
          <p className="mt-4 text-lg text-foreground/60">
            Choose the plan that fits your needs. Upgrade or downgrade at any time.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`rounded-lg border p-8 ${
                tier.highlighted
                  ? 'scale-105 border-foreground/30 ring-2 ring-foreground/10 shadow-lg'
                  : 'border-foreground/10'
              }`}
            >
              <h3 className="text-lg font-semibold text-foreground">{tier.name}</h3>
              <div className="mt-4 flex items-baseline">
                <span className="text-4xl font-bold text-foreground">{tier.price}</span>
                <span className="ml-1 text-foreground/60">{tier.period}</span>
              </div>
              <p className="mt-2 text-sm text-foreground/60">{tier.description}</p>

              <ul className="mt-8 space-y-3">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-foreground/80">
                    <span className="mt-0.5 text-foreground/40">&#10003;</span>
                    {feature}
                  </li>
                ))}
              </ul>

              <Link
                href="/signup"
                className={`mt-8 block w-full rounded-md px-4 py-2 text-center text-sm font-medium transition-colors ${
                  tier.highlighted
                    ? 'bg-foreground text-background hover:bg-foreground/90'
                    : 'border border-foreground/20 text-foreground hover:bg-foreground/5'
                }`}
              >
                {tier.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
