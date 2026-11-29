import { useRef, useState } from 'react'
import { gsap, useGSAP, ScrollTrigger, scrollToTarget } from '../lib/motion'
import { LogoMark, Wordmark } from './ui/Brand'
import { whatsappLink } from '../data/site'

const links = [
  { label: 'Collections', href: '#collections' },
  { label: 'Catalog', href: '#catalog' },
  { label: 'Our Story', href: '#story' },
  { label: 'Custom', href: '#custom' },
]

export function Nav({ ready }: { ready: boolean }) {
  const root = useRef<HTMLElement>(null)
  const [open, setOpen] = useState(false)

  useGSAP(
    () => {
      if (!ready) return
      gsap.from('.nav-inner', { yPercent: -160, autoAlpha: 0, duration: 1.4, delay: 0.5 })

      // Hide on scroll down, reveal on scroll up; add a glassy backdrop after the hero
      const show = gsap.to(root.current, { yPercent: -130, paused: true, duration: 0.6, ease: 'power3.inOut' })
      ScrollTrigger.create({
        start: 'top top',
        end: 'max',
        onUpdate: (self) => {
          if (self.direction === 1 && self.scroll() > 400) show.play()
          else show.reverse()
          root.current?.classList.toggle('nav-solid', self.scroll() > 80)
        },
      })
    },
    { dependencies: [ready], scope: root },
  )

  useGSAP(() => {
    if (open) {
      gsap.to('.mobile-menu', { clipPath: 'circle(150% at 100% 0%)', duration: 1, ease: 'expo.inOut' })
      gsap.fromTo('.mobile-link', { yPercent: 110 }, { yPercent: 0, stagger: 0.07, delay: 0.35, duration: 1 })
    } else {
      gsap.to('.mobile-menu', { clipPath: 'circle(0% at 100% 0%)', duration: 0.8, ease: 'expo.inOut' })
    }
  }, [open])

  const go = (href: string) => {
    setOpen(false)
    scrollToTarget(href, -40)
  }

  return (
    <>
      <header
        ref={root}
        className="fixed inset-x-0 top-0 z-50 px-5 pt-4 md:px-10 [&.nav-solid>div]:bg-cream/75 [&.nav-solid>div]:shadow-[0_10px_40px_-20px_rgba(59,42,34,0.35)] [&.nav-solid>div]:backdrop-blur-xl"
      >
        <div className="nav-inner mx-auto flex max-w-[1500px] items-center justify-between rounded-full px-4 py-3 transition-[background,box-shadow] duration-500 md:px-6">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault()
              go('#top')
            }}
            className="flex items-center gap-3"
            data-cursor-hover
          >
            <LogoMark className="h-9 w-auto" />
            <Wordmark className="hidden h-auto w-[118px] text-terra sm:block" />
          </a>

          <nav className="hidden items-center gap-9 md:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => {
                  e.preventDefault()
                  go(l.href)
                }}
                className="group relative overflow-hidden font-sans text-[12px] font-medium uppercase tracking-[0.2em] text-ink/80"
              >
                <span className="block transition-transform duration-500 ease-[var(--ease-silk)] group-hover:-translate-y-full">
                  {l.label}
                </span>
                <span className="absolute inset-0 translate-y-full text-terra transition-transform duration-500 ease-[var(--ease-silk)] group-hover:translate-y-0">
                  {l.label}
                </span>
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={whatsappLink('Hi Mellorow! I would love to know more about your pieces.')}
              target="_blank"
              rel="noreferrer"
              className="hidden rounded-full bg-terra px-5 py-2.5 font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-cream transition-colors duration-300 hover:bg-ink md:inline-block"
            >
              Enquire
            </a>
            <button
              onClick={() => setOpen((o) => !o)}
              className="relative z-[60] grid h-11 w-11 place-items-center rounded-full bg-terra md:hidden"
              aria-label="Menu"
            >
              <span className={`absolute h-px w-5 bg-cream transition-transform duration-500 ${open ? 'rotate-45' : '-translate-y-1'}`} />
              <span className={`absolute h-px w-5 bg-cream transition-transform duration-500 ${open ? '-rotate-45' : 'translate-y-1'}`} />
            </button>
          </div>
        </div>
      </header>

      <div
        className="mobile-menu fixed inset-0 z-[45] flex flex-col justify-center gap-2 px-8 texture-terra md:hidden"
        style={{ clipPath: 'circle(0% at 100% 0%)' }}
      >
        {links.map((l, i) => (
          <div key={l.href} className="overflow-hidden">
            <a
              href={l.href}
              onClick={(e) => {
                e.preventDefault()
                go(l.href)
              }}
              className="mobile-link flex items-baseline gap-4 font-display text-6xl text-cream"
            >
              <span className="font-sans text-xs text-cream/60">0{i + 1}</span>
              {l.label}
            </a>
          </div>
        ))}
      </div>
    </>
  )
}
