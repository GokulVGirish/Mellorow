import { useEffect, useRef, useState } from 'react'
import { gsap } from '../../lib/motion'

/**
 * Two-part cursor: a precise dot + a lagging ring.
 * Any element with `data-cursor="Label"` grows the ring and shows the label.
 * Elements with `data-cursor-hover` simply enlarge the ring.
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const [label, setLabel] = useState('')
  const [enabled] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches,
  )

  useEffect(() => {
    if (!enabled || !dot.current || !ring.current) return
    document.documentElement.classList.add('has-custom-cursor')

    const dx = gsap.quickTo(dot.current, 'x', { duration: 0.12, ease: 'power3' })
    const dy = gsap.quickTo(dot.current, 'y', { duration: 0.12, ease: 'power3' })
    const rx = gsap.quickTo(ring.current, 'x', { duration: 0.55, ease: 'power3' })
    const ry = gsap.quickTo(ring.current, 'y', { duration: 0.55, ease: 'power3' })

    let shown = false
    const move = (e: PointerEvent) => {
      if (!shown) {
        shown = true
        gsap.to([dot.current, ring.current], { autoAlpha: 1, duration: 0.4 })
      }
      dx(e.clientX)
      dy(e.clientY)
      rx(e.clientX)
      ry(e.clientY)
    }

    const over = (e: PointerEvent) => {
      const t = (e.target as HTMLElement).closest<HTMLElement>('[data-cursor], [data-cursor-hover], a, button')
      const text = t?.dataset.cursor ?? ''
      setLabel(text)
      gsap.to(ring.current, {
        scale: text ? 2.6 : t ? 1.6 : 1,
        backgroundColor: text ? 'rgba(148,77,49,0.92)' : 'rgba(148,77,49,0)',
        borderColor: text ? 'rgba(148,77,49,0)' : 'rgba(148,77,49,0.55)',
        duration: 0.5,
        ease: 'expo.out',
      })
      gsap.to(dot.current, { scale: t ? 0 : 1, duration: 0.3 })
    }
    const leave = () => gsap.to([dot.current, ring.current], { autoAlpha: 0, duration: 0.3 })
    const enter = () => gsap.to([dot.current, ring.current], { autoAlpha: 1, duration: 0.3 })

    window.addEventListener('pointermove', move)
    window.addEventListener('pointerover', over)
    document.addEventListener('pointerleave', leave)
    document.addEventListener('pointerenter', enter)
    return () => {
      document.documentElement.classList.remove('has-custom-cursor')
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerover', over)
      document.removeEventListener('pointerleave', leave)
      document.removeEventListener('pointerenter', enter)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <>
      <div
        ref={ring}
        className="pointer-events-none fixed left-0 top-0 z-[100] -ml-5 -mt-5 grid h-10 w-10 place-items-center rounded-full border border-terra/55 opacity-0 mix-blend-normal"
      >
        <span className="font-sans text-[5px] font-semibold uppercase tracking-[0.2em] text-cream">{label}</span>
      </div>
      <div
        ref={dot}
        className="pointer-events-none fixed left-0 top-0 z-[100] -ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full bg-terra opacity-0"
      />
    </>
  )
}
