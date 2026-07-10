import Image from 'next/image'
import { Mail, Globe, MapPin, AtSign, Hash, Send, ArrowUpRight, Sparkle } from 'lucide-react'
import { contact, type Persona } from '@/lib/portfolio-data'

export function Contact({ persona }: { persona: Persona }) {
  return (
    <section className="px-5 pb-12 sm:px-8">
      <div className="mx-auto max-w-6xl rounded-[2.5rem] border border-border/60 bg-card/60 p-6 sm:p-12">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr_1fr] lg:items-center">
          <div>
            <p className="flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-muted-foreground">
              <Sparkle className="size-3 fill-current text-primary" />
              {persona.role}
            </p>
            <h2 className="mt-4 font-serif text-5xl font-light leading-[0.95] tracking-tight text-foreground sm:text-6xl">
              {"Let's"}
              <br />
              Create
              <br />
              Together
            </h2>
            <p className="mt-5 max-w-xs text-pretty text-sm leading-relaxed text-muted-foreground">
              Have a project in mind or just want to say hello? I&apos;d love to hear from you.
            </p>
            <a
              href={`mailto:${contact.email}`}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              Get in Touch
              <ArrowUpRight className="size-4" />
            </a>
          </div>

          <div className="relative mx-auto aspect-square w-40 overflow-hidden rounded-full border border-border/60 sm:w-52">
            <Image
              src="/images/moon-mountains.png"
              alt="Crescent moon over mountains"
              fill
              sizes="13rem"
              className="object-cover"
            />
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Connect</p>
            <ul className="mt-4 space-y-3 text-sm text-foreground/90">
              <li className="flex items-center gap-3">
                <Mail className="size-4 text-primary" />
                {contact.email}
              </li>
              <li className="flex items-center gap-3">
                <Globe className="size-4 text-primary" />
                {contact.site}
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="size-4 text-primary" />
                {contact.location}
              </li>
            </ul>

            <p className="mt-6 text-xs uppercase tracking-[0.3em] text-muted-foreground">Follow</p>
            <div className="mt-3 flex gap-3">
              {[AtSign, Hash, Send].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="flex size-9 items-center justify-center rounded-full border border-border/60 text-foreground/80 transition-colors hover:border-primary hover:text-primary"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <p className="mt-8 text-center text-xs uppercase tracking-[0.25em] text-muted-foreground">
        © {new Date().getFullYear()} Rea Joy Guarino — Crafted with care
      </p>
    </section>
  )
}
