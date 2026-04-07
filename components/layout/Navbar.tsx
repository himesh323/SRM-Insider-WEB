import Link from "next/link";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/70 backdrop-blur">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl border glass">
            S
          </span>
          SRM Insider
        </Link>

        <nav className="hidden items-center gap-5 text-sm text-muted-foreground md:flex">
          <Link href="/dashboard" className="transition-colors hover:text-foreground">
            Dashboard
          </Link>
          <Link href="/login" className="transition-colors hover:text-foreground">
            Login
          </Link>
          <Link href="/signup" className="transition-colors hover:text-foreground">
            Signup
          </Link>
          <Separator orientation="vertical" className="h-6" />
          <ThemeToggle />
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <Button asChild variant="secondary" className="glass">
            <Link href="/dashboard">Explore</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}

