"use client"

import { useEffect, useState } from "react"

export default function About() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true)
      }
    })
    const element = document.getElementById("about-section")
    if (element) observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="about-section" className="relative py-20 sm:py-32 border-t border-border/50">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-start">
          {/* Left - Visual Story */}
          <div
            className={`relative h-96 sm:h-[500px] transition-all duration-1000 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}
          >
            <div className="absolute inset-0 rounded-2xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/40 to-accent/20" />
              <div className="absolute inset-0 rounded-2xl border border-primary/30 animate-glow" />
              <div className="relative z-10 h-full flex flex-col items-center justify-center space-y-6 p-8">
                <div className="inline-flex items-center justify-center w-28 h-28 rounded-full bg-gradient-to-br from-primary/50 to-accent/30 border-2 border-primary/50">
                  <span className="text-5xl">🎯</span>
                </div>
                <div className="text-center space-y-3">
                  <p className="text-xl font-bold">Psychiatrist + Creator</p>
                  <p className="text-sm text-foreground/60 max-w-xs">
                    Understanding human psychology to create authentic connections
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Story Content */}
          <div
            className={`space-y-8 transition-all duration-1000 delay-300 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}
          >
            <div>
              <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-balance">
                <span className="gradient-text">My Journey</span>
              </h2>
              <p className="text-lg text-foreground/70 leading-relaxed">
                I started as a psychiatrist, understanding the depths of human behavior and emotion. That foundation
                transformed into something powerful: the ability to craft content that speaks to the soul. Every post,
                every story, every campaign is built on genuine human insight.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold">What I Bring</h3>
              <div className="space-y-3">
                {[
                  { title: "Psychological Insight", desc: "Understanding what truly resonates with audiences" },
                  { title: "Strategic Vision", desc: "Data-driven strategies that deliver real results" },
                  { title: "Creative Excellence", desc: "Compelling visuals and narratives that captivate" },
                  { title: "Authentic Storytelling", desc: "Building genuine connections between brands and people" },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="group glass-effect p-4 rounded-lg hover:bg-card/60 transition-all cursor-pointer"
                  >
                    <p className="font-semibold text-accent group-hover:text-accent/80 transition-colors">
                      {item.title}
                    </p>
                    <p className="text-sm text-foreground/60 mt-1">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="glass-effect p-6 rounded-lg border border-accent/20 hover:border-accent/50 transition-all">
                <p className="text-4xl font-bold text-accent">50+</p>
                <p className="text-sm text-foreground/60 mt-2">Brands Transformed</p>
              </div>
              <div className="glass-effect p-6 rounded-lg border border-primary/20 hover:border-primary/50 transition-all">
                <p className="text-4xl font-bold text-primary">2+</p>
                <p className="text-sm text-foreground/60 mt-2">Years of Excellence</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
