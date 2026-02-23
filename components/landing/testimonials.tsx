const testimonials = [
  {
    quote:
      "Prepwise helped me prepare for my senior PM interview at a top-tier company. The AI asked follow-ups I never expected. I felt genuinely prepared on interview day.",
    name: "Priya Sharma",
    role: "Product Manager at Stripe",
    initials: "PS",
  },
  {
    quote:
      "I practiced system design interviews three times a week for a month. The voice format forced me to articulate my thoughts clearly instead of hiding behind bullet points.",
    name: "James Chen",
    role: "Staff Engineer at Datadog",
    initials: "JC",
  },
  {
    quote:
      "The feedback after each session is incredibly detailed. It pinpointed exactly where I was being vague and gave me concrete suggestions to improve.",
    name: "Maria Gonzalez",
    role: "Engineering Manager at Shopify",
    initials: "MG",
  },
]

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 md:py-32 bg-card">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
            Testimonials
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl text-balance">
            Trusted by professionals at leading companies
          </h2>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="flex flex-col rounded-2xl border border-border/60 bg-background p-6"
            >
              <blockquote className="flex-1 text-sm leading-relaxed text-foreground/80">
                {`"${t.quote}"`}
              </blockquote>
              <div className="mt-6 flex items-center gap-3 border-t border-border/50 pt-5">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-xs font-semibold text-foreground">
                  {t.initials}
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
