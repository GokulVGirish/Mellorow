import { Fragment, type ElementType } from 'react'

interface SplitTextProps {
  text: string
  /** split into chars (default) or words */
  by?: 'chars' | 'words'
  as?: ElementType
  className?: string
  /** class added to each char/word span (targets for GSAP) */
  itemClassName?: string
}

/**
 * Splits text into masked lines → words → chars so GSAP can animate
 * each piece. Each word is wrapped in an overflow-hidden mask for the
 * classic "rising letters" reveal.
 */
export function SplitText({
  text,
  by = 'chars',
  as: Tag = 'span',
  className,
  itemClassName = 'char',
}: SplitTextProps) {
  const words = text.split(' ')
  return (
    <Tag className={className} aria-label={text}>
      {words.map((word, wi) => (
        <Fragment key={wi}>
          <span aria-hidden className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
            {by === 'words' ? (
              <span className={`inline-block ${itemClassName}`}>{word}</span>
            ) : (
              word.split('').map((ch, ci) => (
                <span key={ci} className={`inline-block ${itemClassName}`}>
                  {ch}
                </span>
              ))
            )}
          </span>
          {wi < words.length - 1 && ' '}
        </Fragment>
      ))}
    </Tag>
  )
}
