import {
  Mic,
  Settings2,
  BarChart3,
  Brain,
  Shield,
  Clock,
} from "lucide-react"

const features = [
  {
    icon: Settings2,
    title: "Fully configurable",
    description:
      "Choose your domain, role type, interview style, and question count. Every session is tailored to your goals.",
  },
  {
    icon: Mic,
    title: "Real-time voice",
    description:
      "Speak naturally with an AI interviewer that listens, responds, and adapts just like a real conversation.",
  },
  {
    icon: Brain,
    title: "Intelligent feedback",
    description:
      "Receive structured analysis on your answers including clarity, depth, relevance, and areas of improvement.",
  },
  {
    icon: BarChart3,
    title: "Progress tracking",
    description:
      "Monitor your performance over time with session history, scores, and trend insights on your dashboard.",
  },
  {
    icon: Clock,
    title: "Practice anytime",
    description:
      "No scheduling, no waiting. Start an interview in seconds from any device, at any hour.",
  },
  {
    icon: Shield,
    title: "Private and secure",
    description:
      "Your sessions and data are encrypted end-to-end. We never share your interview recordings.",
  },
]

export function Features() {
  return (
    <section id="features" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
            Features
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl text-balance">
            Everything you need to interview with confidence
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            A thoughtfully designed platform that covers the full mock interview
            workflow, from configuration to post-session review.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-2xl border border-border/60 bg-card p-6 transition-shadow hover:shadow-md"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-secondary">
                <feature.icon className="h-5 w-5 text-foreground/70" />
              </div>
              <h3 className="text-base font-semibold text-foreground">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
