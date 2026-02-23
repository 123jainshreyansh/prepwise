"use client"

import { useEffect, useState } from "react"

export function VoiceWaveform() {
  const barCount = 48
  const [heights, setHeights] = useState<number[]>(() =>
    Array.from({ length: barCount }, () => 8 + Math.random() * 24)
  )

  useEffect(() => {
    const interval = setInterval(() => {
      setHeights((prev) =>
        prev.map((h) => {
          const delta = (Math.random() - 0.5) * 14
          return Math.max(4, Math.min(40, h + delta))
        })
      )
    }, 180)
    return () => clearInterval(interval)
  }, [])

  return (
    <div
      className="flex items-center justify-center gap-[3px] h-16 md:h-20"
      role="img"
      aria-label="Audio waveform visualization"
    >
      {heights.map((h, i) => (
        <div
          key={i}
          className="w-1 rounded-full bg-foreground/15 transition-all duration-200 ease-in-out"
          style={{ height: `${h}px` }}
        />
      ))}
    </div>
  )
}
