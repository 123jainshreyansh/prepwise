"use client"

import { useRef, useState, useEffect } from "react"

const companies = [
  { name: "Google", color: "#4285F4" },
  { name: "Microsoft", color: "#00A4EF" },
  { name: "Amazon", color: "#FF9900" },
  { name: "Meta", color: "#0668E1" },
  { name: "Apple", color: "#555555" },
  { name: "Netflix", color: "#E50914" },
  { name: "Stripe", color: "#635BFF" },
  { name: "Uber", color: "#000000" },
  { name: "Airbnb", color: "#FF5A5F" },
  { name: "Spotify", color: "#1DB954" },
  { name: "Adobe", color: "#FF0000" },
  { name: "Salesforce", color: "#00A1E0" },
]

function CompanyLogo({ name, color }: { name: string; color: string }) {
  return (
    <div className="group flex h-10 items-center justify-center px-6 md:px-8 transition-all duration-500">
      <span
        className="text-base font-semibold tracking-tight whitespace-nowrap opacity-30 grayscale transition-all duration-500 group-hover:opacity-80 group-hover:grayscale-0 select-none font-display"
        style={{ color }}
      >
        {name}
      </span>
    </div>
  )
}

export function PlacementMarquee() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [isPaused, setIsPaused] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    const current = scrollRef.current
    if (current) observer.observe(current)
    return () => {
      if (current) observer.unobserve(current)
    }
  }, [])

  return (
    <section
      ref={scrollRef}
      className={`relative py-16 md:py-24 transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      }`}
    >
      <div className="mx-auto max-w-6xl px-6 text-center mb-10 md:mb-12">
        <p className="text-sm font-medium text-muted-foreground/80 tracking-wide">
          Our users have landed roles at leading product companies
        </p>
        <p className="mt-2 text-xs text-muted-foreground/50">
          Outcomes driven by consistent practice and real interview experience.
        </p>
      </div>

      {/* Marquee container */}
      <div
        className="relative overflow-hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Fade masks */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 md:w-40 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 md:w-40 bg-gradient-to-l from-background to-transparent" />

        {/* Scrolling track */}
        <div
          className="flex w-max"
          style={{
            animation: "marquee-scroll 45s linear infinite",
            animationPlayState: isPaused ? "paused" : "running",
          }}
        >
          {/* Duplicate the list 3 times for seamless loop */}
          {[...companies, ...companies, ...companies].map((company, i) => (
            <CompanyLogo key={`${company.name}-${i}`} name={company.name} color={company.color} />
          ))}
        </div>
      </div>

      {/* Trust caption */}
      <div className="mx-auto max-w-6xl px-6 mt-10 md:mt-12 text-center">
        <p className="text-[11px] text-muted-foreground/40 max-w-lg mx-auto leading-relaxed">
          Logos represent companies where users have reported successful placements
          after practicing on our platform.
        </p>
      </div>

      <style jsx>{`
        @keyframes marquee-scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-33.333%);
          }
        }
      `}</style>
    </section>
  )
}
