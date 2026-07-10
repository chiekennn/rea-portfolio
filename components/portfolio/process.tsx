import { Sparkle } from 'lucide-react'
import type { Persona } from '@/lib/portfolio-data'

export function Process({ persona }: { persona: Persona }) {
  return (
    <section className="px-5 sm:px-8">
      <div className="mx-auto max-w-6xl rounded-[2.5rem] bg-primary/85 px-6 py-10 text-primary-foreground sm:px-12 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-primary-foreground/70">
              My Process
            </p>
            <div className="mt-8 grid gap-8 sm:grid-cols-2">
              {persona.process.map((item) => (
                <div key={item.step} className="flex gap-4">
                  <span className="font-serif text-2xl leading-none text-primary-foreground/70">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.15em]">
                      <Sparkle className="size-3 fill-current" />
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-primary-foreground/80">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-primary-foreground/20 pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <p className="text-xs uppercase tracking-[0.3em] text-primary-foreground/70">
              How I Work
            </p>
            <p className="mt-4 text-pretty leading-relaxed text-primary-foreground/90">
              {persona.howIWork}
            </p>
            <p className="mt-6 font-script text-2xl text-primary-foreground/85">
              {"Let's create something extraordinary together."}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
