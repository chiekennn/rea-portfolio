'use client'

import { useState } from 'react'
import Image from 'next/image'
import { personas } from '@/lib/portfolio-data'
import { TabNav } from './tab-nav'
import { Hero } from './hero'
import { Intro } from './intro'
import { Resume } from './resume'
import { Projects } from './projects'
import { Process } from './process'
import { Contact } from './contact'

export function Portfolio() {
  const [active, setActive] = useState(personas[0].id)
  const persona = personas.find((p) => p.id === active) ?? personas[0]

  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* aurora backdrop */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <Image
          src="/images/aurora-bg.png"
          alt=""
          aria-hidden="true"
          fill
          priority
          className="object-cover opacity-70"
        />
        <div className="aurora-veil absolute inset-0" />
        <div className="absolute inset-0 bg-background/40" />
      </div>

      <TabNav active={active} onChange={setActive} />

      <div key={persona.id} className="animate-in fade-in duration-500">
        <Hero persona={persona} />
        <div className="mt-2 space-y-2 pb-8">
          <Intro persona={persona} />
          <Resume persona={persona} />
          <Projects persona={persona} />
          <Process persona={persona} />
          <Contact persona={persona} />
        </div>
      </div>
    </main>
  )
}
