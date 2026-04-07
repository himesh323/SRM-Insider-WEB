import Link from "next/link";
import { MotionDiv, MotionH1, MotionP } from "@/components/motion/Motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Briefcase, GraduationCap, Sparkles } from "lucide-react";

const features = [
  {
    icon: Briefcase,
    title: "Placements that feel real",
    desc: "Interview-ready insights, role breakdowns, prep stacks, and honest outcomes.",
  },
  {
    icon: GraduationCap,
    title: "Internships, decoded",
    desc: "Applications, referrals, timelines, and what actually worked for SRM students.",
  },
  {
    icon: Sparkles,
    title: "Campus life, curated",
    desc: "Clubs, events, routines, and the small details that make campus memorable.",
  },
];

export default function HomePage() {
  return (
    <div className="container py-14 md:py-20">
      <section className="relative overflow-hidden rounded-3xl border bg-gradient-to-b from-slate-50/70 to-white/30 p-8 dark:from-slate-950/50 dark:to-slate-950/10 md:p-12">
        <div className="absolute -top-24 right-[-120px] h-[320px] w-[320px] rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="absolute -bottom-24 left-[-120px] h-[320px] w-[320px] rounded-full bg-fuchsia-500/15 blur-3xl" />

        <Badge className="glass">Premium • Recruiter-ready UI</Badge>

        <div className="mt-6 grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <MotionH1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="text-balance text-4xl font-semibold tracking-tight md:text-5xl"
            >
              Your Gateway to SRM Insider
            </MotionH1>

            <MotionP
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="mt-4 text-pretty text-base text-muted-foreground md:text-lg"
            >
              Placements, internships, and campus life—packaged like a modern product. Search,
              filter, and save the posts you care about most.
            </MotionP>

            <MotionDiv
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-7 flex flex-wrap gap-3"
            >
              <Button asChild className="glass">
                <Link href="/dashboard">
                  Explore Now <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>

              <Button asChild variant="secondary">
                <Link href="/signup">Create account</Link>
              </Button>
            </MotionDiv>

            <div className="mt-6 flex flex-wrap gap-2 text-xs text-muted-foreground">
              <span className="glass rounded-full px-3 py-1">Dark mode</span>
              <span className="glass rounded-full px-3 py-1">Bookmarks</span>
              <span className="glass rounded-full px-3 py-1">Search + Filters</span>
              <span className="glass rounded-full px-3 py-1">Framer Motion</span>
            </div>
          </div>

          <div className="grid gap-4 md:justify-items-end">
            <Card className="glass w-full max-w-lg p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-medium">Today’s highlight</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    “My on-campus placement prep stack, week-by-week.”
                  </p>
                </div>
                <Badge variant="secondary">Placements</Badge>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-3">
                {["Prep", "Shortlists", "Interviews"].map((t) => (
                  <div key={t} className="glass rounded-xl p-3">
                    <p className="text-xs text-muted-foreground">{t}</p>
                    <p className="mt-1 text-sm font-semibold">Insights</p>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="glass w-full max-w-lg p-5">
              <p className="text-sm font-medium">Designed for speed</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Find posts in seconds and keep your shortlist saved locally.
              </p>
              <div className="mt-4 h-2 w-full rounded-full bg-slate-200/60 dark:bg-slate-800">
                <div className="h-2 w-2/3 rounded-full bg-indigo-500/70" />
              </div>
            </Card>
          </div>
        </div>
      </section>

      <section className="mt-12 md:mt-16">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">What you’ll get</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            A clean, modern experience with consistent spacing, typography, and motion.
          </p>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {features.map((f, idx) => (
            <MotionDiv
              key={f.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20%" }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
            >
              <Card className="glass h-full p-6 transition will-change-transform hover:-translate-y-0.5">
                <f.icon className="h-5 w-5 text-indigo-500" />
                <h3 className="mt-4 text-base font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
              </Card>
            </MotionDiv>
          ))}
        </div>
      </section>

      <section className="mt-12 md:mt-16">
        <Card className="glass p-8">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="md:col-span-2">
              <h3 className="text-xl font-semibold tracking-tight">Testimonials (optional)</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                “This feels like a real product. The filters + saved posts made my prep organized.”
              </p>
              <p className="mt-3 text-sm text-muted-foreground">— SRM Final Year, CSE</p>
            </div>
            <div className="md:text-right">
              <Button asChild variant="secondary">
                <Link href="/dashboard">Browse posts</Link>
              </Button>
            </div>
          </div>
        </Card>
      </section>
    </div>
  );
}

