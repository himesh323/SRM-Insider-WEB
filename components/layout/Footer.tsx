import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t">
      <div className="container py-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-medium">SRM Insider</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Built for a premium recruitment challenge.
            </p>
          </div>

          <div className="flex gap-5 text-sm text-muted-foreground">
            <Link className="transition-colors hover:text-foreground" href="/dashboard">
              Dashboard
            </Link>
            <Link className="transition-colors hover:text-foreground" href="/login">
              Login
            </Link>
            <Link className="transition-colors hover:text-foreground" href="/signup">
              Signup
            </Link>
          </div>
        </div>

        <p className="mt-8 text-xs text-muted-foreground">
          © {new Date().getFullYear()} SRM Insider. Demo UI only (no backend).
        </p>
      </div>
    </footer>
  );
}

