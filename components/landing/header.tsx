import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'

export default async function Header() {
  const supabase = await createClient()
  const { data } = await supabase.auth.getClaims()
  const claims = data?.claims

  return (
    <header className="sticky top-0 z-50 border-b border-foreground/10 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="text-xl font-bold text-foreground">
          HeyGen SaaS
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <a href="#features" className="text-sm text-foreground/60 transition-colors hover:text-foreground">
            Features
          </a>
          <a href="#pricing" className="text-sm text-foreground/60 transition-colors hover:text-foreground">
            Pricing
          </a>
        </nav>

        <div className="flex items-center gap-4">
          {claims ? (
            <>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-foreground text-sm font-medium text-background">
                {(claims.email as string)?.[0]?.toUpperCase() ?? '?'}
              </span>
              <Link
                href="/logout"
                className="text-sm text-foreground/60 transition-colors hover:text-foreground"
              >
                Log out
              </Link>
            </>
          ) : (
            <Link
              href="/login"
              className="rounded-md bg-foreground px-4 py-2 text-sm text-background transition-colors hover:bg-foreground/90"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </header>
  )
}
