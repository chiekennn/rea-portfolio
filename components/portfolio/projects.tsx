import Image from 'next/image'
import { Sparkle } from 'lucide-react'
import type { Persona } from '@/lib/portfolio-data'

export function Projects({ persona }: { persona: Persona }) {
  if (persona.projects.length === 0) return null

  return (
    <section className="px-5 py-14 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <h2 className="flex items-center justify-center gap-3 text-center text-sm uppercase tracking-[0.35em] text-foreground/80">
          <Sparkle className="size-3 fill-current text-primary" />
          Selected Work
          <Sparkle className="size-3 fill-current text-primary" />
        </h2>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {persona.projects.map((project) => (
            <figure key={project.name} className="group">
              <div className="relative aspect-[3/4] overflow-hidden rounded-t-[3rem] rounded-b-xl border border-border/60">
                <Image
                  src={project.image || '/placeholder.svg'}
                  alt={`${project.name} — ${project.category}`}
                  fill
                  sizes="(max-width: 1024px) 45vw, 20rem"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent" />
              </div>
              <figcaption className="mt-4 text-center">
                <p className="font-serif text-xl text-foreground">{project.name}</p>
                <p className="mt-1 text-[0.7rem] uppercase tracking-[0.2em] text-muted-foreground">
                  {project.category}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
