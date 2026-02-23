import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Check } from "lucide-react"

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "",
    description: "Try the experience before committing.",
    features: [
      "1 AI voice interview session",
      "Basic interview flow",
      "Standard questions",
      "Limited feedback",
    ],
    cta: "Start Free",
    ctaVariant: "outline" as const,
    highlighted: false,
    href: "https://ai-mock-interviews-theta-swart.vercel.app/sign-up",
  },
  {
    name: "Starter",
    price: "$30",
    period: "/ month",
    description: "Perfect for focused practice.",
    features: [
      "5 interviews per month",
      "Custom interview setup",
      "Voice-based sessions",
      "Performance summary",
      "Basic scoring",
    ],
    cta: "Get Started",
    ctaVariant: "default" as const,
    highlighted: false,
    href: "https://ai-mock-interviews-theta-swart.vercel.app/sign-up",
  },
  {
    name: "Pro",
    price: "$100",
    period: "/ month",
    description: "For serious preparation and measurable improvement.",
    features: [
      "10 interviews per month",
      "Fully customizable interviews",
      "Detailed performance analysis",
      "Improvement recommendations",
      "Overall interview score",
      "Strengths & weaknesses breakdown",
      "Session history dashboard",
    ],
    cta: "Upgrade to Pro",
    ctaVariant: "default" as const,
    highlighted: true,
    href: "https://ai-mock-interviews-theta-swart.vercel.app/sign-up",
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "Designed for teams and organizations.",
    features: [
      "Unlimited interviews",
      "Team dashboards",
      "Advanced analytics",
      "Dedicated support",
      "Custom integrations",
      "Admin controls",
    ],
    cta: "Contact Sales",
    ctaVariant: "outline" as const,
    highlighted: false,
    href: "https://ai-mock-interviews-theta-swart.vercel.app/sign-up",
  },
]

export function Pricing() {
  return (
    <section id="pricing" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
            Pricing
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl text-balance">
            Invest in your career growth
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground text-balance">
            Choose a plan that fits your preparation needs. No hidden fees, cancel anytime.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col rounded-xl border bg-card p-6 transition-shadow hover:shadow-md ${
                plan.highlighted
                  ? "border-foreground/20 shadow-md ring-1 ring-foreground/5 lg:scale-105"
                  : "border-border"
              }`}
            >
              {plan.highlighted && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-foreground text-background hover:bg-foreground/90 text-xs px-3 py-0.5">
                  Most Popular
                </Badge>
              )}

              <div className="mb-6">
                <h3 className="font-display text-lg font-semibold text-foreground">
                  {plan.name}
                </h3>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="font-display text-4xl font-semibold tracking-tight text-foreground">
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span className="text-sm text-muted-foreground">
                      {plan.period}
                    </span>
                  )}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {plan.description}
                </p>
              </div>

              <ul className="mb-8 flex flex-1 flex-col gap-3" role="list">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-foreground/60" />
                    <span className="text-sm text-muted-foreground">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <Button
                variant={plan.ctaVariant}
                className={`w-full ${
                  plan.highlighted
                    ? "bg-foreground text-background hover:bg-foreground/90"
                    : ""
                }`}
                asChild
              >
                <a href={plan.href}>{plan.cta}</a>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
