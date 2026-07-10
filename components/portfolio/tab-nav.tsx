'use client'

import { cn } from '@/lib/utils'
import { personas } from '@/lib/portfolio-data'

export function TabNav({
  active,
  onChange,
}: {
  active: string
  onChange: (id: string) => void
}) {
  return (
    <nav
      aria-label="Service areas"
      className="sticky top-0 z-30 border-b border-border/40 bg-background/70 backdrop-blur-xl"
    >
      <div className="mx-auto flex max-w-6xl items-center gap-1 overflow-x-auto px-3 py-3 sm:justify-center sm:gap-2">
        {personas.map((persona) => {
          const isActive = persona.id === active
          return (
            <button
              key={persona.id}
              type="button"
              onClick={() => onChange(persona.id)}
              aria-pressed={isActive}
              className={cn(
                'whitespace-nowrap rounded-full px-4 py-2 text-xs font-medium uppercase tracking-[0.15em] transition-colors sm:text-sm',
                isActive
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-secondary hover:text-foreground',
              )}
            >
              {persona.tab}
            </button>
          )
        })}
      </div>
    </nav>
  )
}
