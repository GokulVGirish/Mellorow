import { useRef, type ReactNode, type MouseEvent } from 'react'
import { gsap } from '../../lib/motion'

interface Props {
  children: ReactNode
  href?: string
  onClick?: () => void
  variant?: 'solid' | 'outline' | 'light'
  className?: string
  target?: string
}

const styles = {
  solid: 'bg-terra text-cream',
  outline: 'border border-terra/40 text-terra',
  light: 'bg-cream text-terra',
}
const fills = {
  solid: 'bg-ink',
  outline: 'bg-terra',
  light: 'bg-ochre',
}

/**
 * Pill button that leans toward the cursor and fills with a rising
 * arch of colour on hover.
 */
export function MagneticButton({ children, href, onClick, variant = 'solid', className = '', target }: Props) {
  const root = useRef<HTMLElement>(null)
  const inner = useRef<HTMLSpanElement>(null)
  const fill = useRef<HTMLSpanElement>(null)

  const move = (e: MouseEvent) => {
    const el = root.current!
    const r = el.getBoundingClientRect()
    const x = e.clientX - r.left - r.width / 2
    const y = e.clientY - r.top - r.height / 2
    gsap.to(el, { x: x * 0.3, y: y * 0.4, duration: 0.6, ease: 'power3.out' })
    gsap.to(inner.current, { x: x * 0.12, y: y * 0.15, duration: 0.6, ease: 'power3.out' })
  }
  const enter = () => {
    gsap.fromTo(fill.current, { yPercent: 110 }, { yPercent: 0, duration: 0.7, ease: 'expo.out' })
    if (variant === 'outline') gsap.to(inner.current, { color: '#F2EBDB', duration: 0.3 })
  }
  const leave = () => {
    gsap.to([root.current, inner.current], { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.35)' })
    gsap.to(fill.current, { yPercent: -110, duration: 0.6, ease: 'expo.out' })
    if (variant === 'outline') gsap.to(inner.current, { color: '#944D31', duration: 0.3 })
  }

  const cls = `group relative inline-flex items-center justify-center overflow-hidden rounded-full px-8 py-4 font-sans text-[13px] font-medium uppercase tracking-[0.18em] ${styles[variant]} ${className}`
  const content = (
    <>
      <span
        ref={fill}
        className={`absolute -inset-px translate-y-[110%] rounded-t-[999px] ${fills[variant]}`}
        aria-hidden
      />
      <span ref={inner} className="relative z-10 inline-flex items-center gap-3">
        {children}
      </span>
    </>
  )

  const handlers = { onMouseMove: move, onMouseEnter: enter, onMouseLeave: leave }

  if (href) {
    return (
      <a
        ref={root as React.RefObject<HTMLAnchorElement>}
        href={href}
        target={target}
        rel={target ? 'noreferrer' : undefined}
        className={cls}
        data-cursor-hover
        {...handlers}
      >
        {content}
      </a>
    )
  }
  return (
    <button
      ref={root as React.RefObject<HTMLButtonElement>}
      onClick={onClick}
      className={cls}
      data-cursor-hover
      {...handlers}
    >
      {content}
    </button>
  )
}
