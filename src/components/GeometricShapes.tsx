import type { CSSProperties, HTMLAttributes } from 'react'
import { cn } from '../lib/cn'

export type ShapeKind =
  | 'circle'
  | 'square'
  | 'half-top'
  | 'half-right'
  | 'half-bottom'
  | 'half-left'
  | 'quarter-tl'
  | 'quarter-tr'
  | 'quarter-br'
  | 'quarter-bl'

export type ShapeColor = 'yellow' | 'red' | 'blue' | 'ink' | 'white' | 'grey' | 'coral' | 'bone'

const KIND: Record<ShapeKind, string> = {
  circle: 'aspect-square rounded-full',
  square: 'aspect-square',
  // "half-top" = the curved side faces up, flat edge at the bottom.
  'half-top': 'aspect-[2/1] rounded-t-full',
  'half-bottom': 'aspect-[2/1] rounded-b-full',
  'half-left': 'aspect-[1/2] rounded-l-full',
  'half-right': 'aspect-[1/2] rounded-r-full',
  // "quarter-tl" = the curved corner is top-left; the centre of the arc is bottom-right.
  'quarter-tl': 'aspect-square rounded-tl-full',
  'quarter-tr': 'aspect-square rounded-tr-full',
  'quarter-br': 'aspect-square rounded-br-full',
  'quarter-bl': 'aspect-square rounded-bl-full',
}

const COLOR: Record<ShapeColor, string> = {
  yellow: 'bg-yellow',
  red: 'bg-red',
  blue: 'bg-blue',
  ink: 'bg-ink',
  white: 'bg-white',
  grey: 'bg-grey',
  coral: 'bg-coral',
  bone: 'bg-bone',
}

interface ShapeProps extends HTMLAttributes<HTMLSpanElement> {
  kind: ShapeKind
  color: ShapeColor
  style?: CSSProperties
}

/** A single flat Bauhaus primitive drawn with CSS. Size it with a width class. */
export function Shape({ kind, color, className, ...rest }: ShapeProps) {
  return <span aria-hidden className={cn('block', KIND[kind], COLOR[color], className)} {...rest} />
}

/**
 * The NTHFOLD "fold band": a strip divided by successive halving
 * (1/2 · 1/4 · 1/8 · 1/16 · 1/16), echoing the proportions of the symbol.
 */
export function FoldStrip({ className, inverted = false }: { className?: string; inverted?: boolean }) {
  return (
    <div aria-hidden className={cn('flex w-full', className)}>
      <span data-fold className={cn('w-1/2', inverted ? 'bg-white' : 'bg-ink')} />
      <span data-fold className="w-1/4 bg-yellow" />
      <span data-fold className="w-[12.5%] bg-red" />
      <span data-fold className="w-[6.25%] bg-blue" />
      <span data-fold className="w-[6.25%] bg-grey" />
    </div>
  )
}
