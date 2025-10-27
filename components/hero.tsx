"use client"

import { useEffect, useState } from "react"

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="relative min-h-screen overflow-hidden pt-20 pb-20 sm:pt-32 sm:pb-32 flex items-center">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
          {/* Left Content - Story */}
          <div
            className={`space-y-8 transition-all duration-1000 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}
          >
            <div className="space-y-4">
              <div className="inline-block">
                <span className="text-xs font-bold text-accent uppercase tracking-widest px-3 py-1 rounded-full bg-accent/10 border border-accent/30">
                  Social Media Strategist
                </span>
              </div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-balance leading-tight">
                <span className="gradient-text">Transform</span> Your Brand's Story
              </h1>
              <p className="text-xl text-foreground/70 leading-relaxed max-w-lg">
                From psychiatry to digital storytelling. I craft authentic narratives that turn audiences into loyal
                communities. 50+ brands transformed. Countless stories told.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
              <a
                href="#contact"
                className="group relative inline-flex items-center justify-center px-8 py-4 rounded-lg bg-accent text-accent-foreground font-semibold overflow-hidden transition-all hover:shadow-2xl hover:shadow-accent/40"
              >
                <span className="relative z-10">Start Your Story</span>
                <div className="absolute inset-0 bg-gradient-to-r from-accent to-primary opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
              <a
                href="#portfolio"
                className="inline-flex items-center justify-center px-8 py-4 rounded-lg glass-effect font-semibold hover:bg-card/60 transition-all group"
              >
                View Portfolio
                <svg
                  className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
            </div>

            {/* Contact Info - Minimal */}
            <div className="flex flex-wrap gap-8 pt-8 border-t border-border/50">
              <div className="group">
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Phone</p>
                <p className="font-semibold text-foreground group-hover:text-accent transition-colors">
                  +251 981 782 121
                </p>
              </div>
              <div className="group">
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Email</p>
                <p className="font-semibold text-foreground group-hover:text-accent transition-colors">
                  kehlenethan43@gmail.com
                </p>
              </div>
              <div className="group">
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Location</p>
                <p className="font-semibold text-foreground group-hover:text-accent transition-colors">
                  Addis Ababa, Ethiopia
                </p>
              </div>
            </div>
          </div>

          {/* Right Visual - Futuristic */}
          <div
            className={`relative h-96 sm:h-[500px] transition-all duration-1000 delay-300 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}
          >
            <div className="absolute inset-0 rounded-2xl overflow-hidden">
              {/* Animated gradient background */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent/30 via-primary/20 to-background" />
              <div className="absolute inset-0 bg-gradient-to-tl from-primary/20 via-transparent to-accent/10" />

              {/* Animated border glow */}
              <div className="absolute inset-0 rounded-2xl border border-accent/30 animate-glow" />

              {/* Content */}
              <div className="relative z-10 h-full flex flex-col items-center justify-center space-y-6 p-8">
                <div className="inline-flex items-center justify-center w-32 h-32 rounded-full bg-gradient-to-br from-accent/40 to-primary/40 border-2 border-accent/50 animate-glow">
                  <span className="text-6xl">✨</span>
                </div>
                <div className="text-center space-y-2">
                  <p className="text-2xl font-bold text-balance">Digital Storyteller</p>
                  <p className="text-sm text-foreground/60">Crafting narratives that resonate</p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 w-full pt-4">
                  <div className="glass-effect p-3 rounded-lg text-center">
                    <p className="text-2xl font-bold text-accent">50+</p>
                    <p className="text-xs text-foreground/60">Brands</p>
                  </div>
                  <div className="glass-effect p-3 rounded-lg text-center">
                    <p className="text-2xl font-bold text-accent">2+</p>
                    <p className="text-xs text-foreground/60">Years</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
