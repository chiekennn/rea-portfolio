import { Moon, Star, Sparkles, Sparkle } from 'lucide-react'
import type { Persona } from '@/lib/portfolio-data'

const icons = [Sparkles, Moon, Star, Sparkle]

export function Intro({ persona }: { persona: Persona }) {
  return (
    <section className="px-5 sm:px-8">
      <div className="mx-auto max-w-6xl rounded-[2.5rem] bg-panel px-6 py-10 text-panel-foreground sm:px-12 sm:py-14">
        <div className="grid gap-10">
          <div>
            <p className="flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-panel-foreground/60">
              Introduction
              <span className="h-px w-8 bg-panel-foreground/30" />
              <Sparkle className="size-3 fill-current" />
            </p>
            <h2 className="mt-4 font-serif text-4xl font-medium tracking-tight sm:text-5xl">
              {"Hi, I'm Rea Joy"}
            </h2>
            <p className="mt-4 max-w-md text-pretty leading-relaxed text-panel-foreground/80">
              {persona.intro}
            </p>
            <p className="mt-6 font-script text-2xl text-panel-foreground/70">
              {persona.script}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
