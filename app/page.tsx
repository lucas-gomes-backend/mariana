"use client"

import { useState, useEffect } from "react"
import { AnimatePresence } from "framer-motion"
import { LoadingScreen } from "@/components/loading-screen"
import { FloatingHearts, TwinklingStars } from "@/components/floating-elements"
import { HeroSection } from "@/components/hero-section"
import { LettersSection } from "@/components/letters-section"
import { ThingsSection } from "@/components/things-section"
import { TimelineSection } from "@/components/timeline-section"
import { FinalSection } from "@/components/final-section"
import { MusicPlayer } from "@/components/music-player"

export default function LovePage() {
  const [isLoading, setIsLoading] = useState(true)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && (
          <LoadingScreen onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {!isLoading && (
        <main className="relative min-h-screen overflow-hidden">
          {/* Elementos flutuantes de fundo */}
          <FloatingHearts />
          <TwinklingStars />

          {/* Seções do site */}
          <HeroSection />
          <LettersSection />
          <ThingsSection />
          <TimelineSection />
          <FinalSection />

          {/* Player de música */}
          <MusicPlayer />

          {/* Footer */}
          <footer className="py-8 text-center bg-secondary/20">
            <p
              className="text-muted-foreground"
              style={{ fontFamily: "var(--font-dancing)" }}
            >
              Feito com muito amor 💕
            </p>
          </footer>
        </main>
      )}
    </>
  )
}
