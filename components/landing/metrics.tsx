const metrics = [
  { value: "50,000+", label: "Mock interviews completed" },
  { value: "12,000+", label: "Active practitioners" },
  { value: "4.8/5", label: "Average user rating" },
  { value: "89%", label: "Reported confidence boost" },
]

export function Metrics() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {metrics.map((metric) => (
            <div key={metric.label} className="text-center">
              <p className="font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
                {metric.value}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
