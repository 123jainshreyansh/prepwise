const steps = [
  {
    number: "01",
    title: "Configure your session",
    description:
      "Select your target domain, role level, interview style (behavioral, technical, or mixed), and the number of questions.",
  },
  {
    number: "02",
    title: "Start the voice interview",
    description:
      "Click start and begin speaking with the AI interviewer. It listens to your answers and asks follow-up questions in real time.",
  },
  {
    number: "03",
    title: "Review your performance",
    description:
      "After the session, receive a detailed scorecard with feedback on each answer, overall performance, and actionable tips.",
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 md:py-32 bg-card">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
            How it works
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl text-balance">
            Three steps to your best interview
          </h2>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {steps.map((step, i) => (
            <div key={step.number} className="relative pl-0">
              <div className="flex flex-col">
                <span className="font-display text-4xl font-semibold text-border/80">
                  {step.number}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
