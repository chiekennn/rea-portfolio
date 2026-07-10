import Image from 'next/image'
import type { Persona } from '@/lib/portfolio-data'

export function Hero({ persona }: { persona: Persona }) {
  const keywords = persona.services.map((s) => s.title)

  return (
    <header className="relative overflow-hidden px-5 pt-8 pb-4 sm:px-8">
      {/* wordmark + portrait */}
      <div className="relative mx-auto max-w-6xl">
        <h1 className="text-glow pointer-events-none whitespace-nowrap text-center font-serif font-light leading-[0.9] tracking-tight text-primary/90">
          <span className="inline-block text-[clamp(2.25rem,8vw,7rem)]">Rea Joy Guarino</span>
        </h1>

        <div className="relative z-10 mx-auto mt-6 flex w-[62%] max-w-sm justify-center">
          <div className="relative aspect-[3/4] w-full">
            <div className="absolute inset-x-0 bottom-0 top-6 rounded-t-full bg-gradient-to-b from-lilac/60 to-transparent blur-md" />
            <Image
              src="/images/portrait.png"
              alt="Portrait of Rea"
              fill
              priority
              sizes="(max-width: 640px) 62vw, 24rem"
              className="rounded-t-full object-cover object-top"
            />
          </div>
        </div>
      </div>
    </header>
  )
}
