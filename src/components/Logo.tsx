import wordmarkLight from '../assets/logo/wordmark-on-light.webp'
import wordmarkDark from '../assets/logo/wordmark-on-dark.webp'
import symbolLight from '../assets/logo/symbol-mark-light.png'
import symbolDark from '../assets/logo/symbol-mark-dark.png'
import { cn } from '../lib/cn'

/**
 * Official NTHFOLD wordmark, rendered from the supplied files only.
 * "light" is for white backgrounds, "dark" for black (#0C0C0C) backgrounds.
 */
export function Wordmark({ variant = 'light', className, lazy = false }: { variant?: 'light' | 'dark'; className?: string; lazy?: boolean }) {
  return (
    <img
      src={variant === 'light' ? wordmarkLight : wordmarkDark}
      width={2000}
      height={401}
      alt="NTHFOLD"
      loading={lazy ? 'lazy' : 'eager'}
      decoding="async"
      className={cn('block h-auto select-none', className)}
      draggable={false}
    />
  )
}

export const SYMBOL_SRC = { light: symbolLight, dark: symbolDark }

/** Official square symbol (cropped from the supplied file, colours untouched). */
export function Symbol({ variant = 'light', className, alt = '' }: { variant?: 'light' | 'dark'; className?: string; alt?: string }) {
  return (
    <img
      src={SYMBOL_SRC[variant]}
      width={640}
      height={640}
      alt={alt}
      aria-hidden={alt ? undefined : true}
      decoding="async"
      loading="lazy"
      className={cn('block select-none', className)}
      draggable={false}
    />
  )
}
