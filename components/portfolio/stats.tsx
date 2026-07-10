import { Star, Moon, Sparkles, Sparkle } from 'lucide-react'
import type { Persona } from '@/lib/portfolio-data'

const icons = [Sparkles, Moon, Star, Sparkle]

export function Stats({ persona }: { persona: Persona }) {
  return (
    <section className="px-5 py-16 sm:px-8">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-y-10 gap-x-6 lg:grid-cols-4">
        {persona.stats.map((stat, i) => {
          const Icon = icons[i % icons.length]
          return (
            <div
              key={stat.label}
              className="flex flex-col items-center text-center lg:border-r lg:border-border/50 lg:last:border-r-0"
            >
              <Icon className="size-4 text-primary" />
              <p className="mt-3 font-serif text-4xl font-light text-foreground sm:text-5xl">
                {stat.value}
              </p>
              <p className="mt-2 max-w-[10rem] text-[0.7rem] uppercase tracking-[0.2em] text-muted-foreground">
                {stat.label}
              </p>
            </div>
          )
        })}
      </div>
    </section>
  )
}
