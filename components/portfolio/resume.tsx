'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight, Sparkle } from 'lucide-react'
import type { Persona } from '@/lib/portfolio-data'

export function Resume({ persona }: { persona: Persona }) {
  if (!persona.resume) return null

  const { summary, tools, workExperience } = persona.resume
  const [activeExperience, setActiveExperience] = useState(0)

  const currentExperience = workExperience[activeExperience]

  const goPrevious = () => {
    setActiveExperience((current) => (current - 1 + workExperience.length) % workExperience.length)
  }

  const goNext = () => {
    setActiveExperience((current) => (current + 1) % workExperience.length)
  }

  return (
    <section className="px-5 py-10 sm:px-8">
      <div className="mx-auto max-w-6xl rounded-[2.5rem] border border-border/60 bg-card/70 px-6 py-10 sm:px-12 sm:py-14">
        <div className="flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-muted-foreground">
          <Sparkle className="size-3 fill-current text-primary" />
          Resume Snapshot
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Summary</p>
            <p className="mt-3 text-pretty leading-relaxed text-foreground/85">{summary}</p>
          </div>

          <div className="grid gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                Work Experience
              </p>
              <div className="mt-4 rounded-[2rem] border border-border/60 bg-background/70 p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
                    {activeExperience + 1} of {workExperience.length}
                  </p>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={goPrevious}
                      aria-label="Previous experience"
                      className="inline-flex size-9 items-center justify-center rounded-full border border-border/60 text-foreground/80 transition-colors hover:border-primary hover:text-primary"
                    >
                      <ChevronLeft className="size-4" />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Next experience"
                      className="inline-flex size-9 items-center justify-center rounded-full border border-border/60 text-foreground/80 transition-colors hover:border-primary hover:text-primary"
                    >
                      <ChevronRight className="size-4" />
                    </button>
                  </div>
                </div>

                <article
                  key={`${currentExperience.company}-${currentExperience.title}`}
                  className="mt-5 animate-in fade-in slide-in-from-right-2 duration-300"
                >
                  <div className="flex flex-col gap-1">
                    <h3 className="font-serif text-xl text-foreground">{currentExperience.title}</h3>
                    <p className="text-sm uppercase tracking-[0.18em] text-muted-foreground">
                      {currentExperience.company}
                    </p>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-foreground/80">
                    {currentExperience.description}
                  </p>
                </article>
              </div>
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Tools</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-border/60 bg-background/70 px-3 py-1 text-xs text-foreground/80"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}