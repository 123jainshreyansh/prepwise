import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function CTA() {
  return (
    <section id="pricing" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="relative mx-auto max-w-3xl rounded-3xl border border-border/60 bg-card px-8 py-16 text-center shadow-sm md:px-16 md:py-20">
          <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
            Ready to begin?
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl text-balance">
            Your next interview starts here
          </h2>
          <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
            Join thousands of professionals who practice smarter, not harder.
            Start your first AI mock interview in under a minute.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Button size="lg" className="gap-2 px-8 text-sm" asChild>
              <a href="https://ai-mock-interviews-theta-swart.vercel.app/sign-up">
                Create free account
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
            <Button variant="outline" size="lg" className="px-8 text-sm text-muted-foreground">
              View pricing
            </Button>
          </div>
          <p className="mt-5 text-xs text-muted-foreground/70">
            Free plan includes 5 mock interviews per month.
          </p>
        </div>
      </div>
    </section>
  )
}
