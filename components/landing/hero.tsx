"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Play } from "lucide-react"
import { VoiceWaveform } from "@/components/landing/voice-waveform"

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 md:pt-44 md:pb-32">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] rounded-full bg-muted/40 blur-3xl" />
      </div>

      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <Badge variant="secondary" className="mb-6 px-3 py-1.5 text-xs font-medium text-muted-foreground border border-border/60 bg-card">
            Now in Public Beta
          </Badge>

          <h1 className="font-display text-4xl font-semibold leading-tight tracking-tight text-foreground md:text-6xl md:leading-tight text-balance">
            Practice interviews with an AI voice agent
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Configure your domain, role, and interview style. Then step into a
            realistic voice conversation that sharpens your answers and builds
            confidence.
          </p>

          <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Button size="lg" className="gap-2 px-6 text-sm" asChild>
              <a href="https://ai-mock-interviews-theta-swart.vercel.app/sign-up">
                Start practicing
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
            <Button variant="outline" size="lg" className="gap-2 px-6 text-sm text-muted-foreground">
              <Play className="h-3.5 w-3.5" />
              Watch demo
            </Button>
          </div>

          <p className="mt-5 text-xs text-muted-foreground/70">
            No credit card required. Free tier available.
          </p>
        </div>

        {/* Voice waveform illustration */}
        <div className="mx-auto mt-16 max-w-2xl md:mt-20">
          <div className="relative rounded-2xl border border-border/60 bg-card p-6 shadow-sm md:p-10">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary">
                  <span className="text-xs font-semibold text-primary-foreground">AI</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">Prepwise Interviewer</p>
                  <p className="text-xs text-muted-foreground">Senior Engineering Interview</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                </span>
                <span className="text-xs text-muted-foreground">Live</span>
              </div>
            </div>

            <VoiceWaveform />

            <div className="mt-6 rounded-xl bg-secondary/60 px-5 py-4">
              <p className="text-sm leading-relaxed text-foreground/80 italic">
                {"\"Tell me about a time you led a complex technical project. What challenges did you face and how did you overcome them?\""}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
