import { createContext, useCallback, useContext, useState, type ReactNode } from 'react'

const KEY = 'nthfold:intro-seen'

interface IntroState {
  /** Whether the brief logo intro plays on this visit. */
  showIntro: boolean
  /** True once the intro has handed over to the page (immediately if it is skipped). */
  ready: boolean
  finish: () => void
}

const IntroContext = createContext<IntroState>({ showIntro: false, ready: true, finish: () => {} })

function shouldShowIntro() {
  if (typeof window === 'undefined') return false
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  try {
    return sessionStorage.getItem(KEY) !== '1'
  } catch {
    return true
  }
}

export function IntroProvider({ children }: { children: ReactNode }) {
  const [showIntro] = useState(shouldShowIntro)
  const [ready, setReady] = useState(!showIntro)

  const finish = useCallback(() => {
    try {
      sessionStorage.setItem(KEY, '1')
    } catch {
      /* storage unavailable */
    }
    setReady(true)
  }, [])

  return <IntroContext.Provider value={{ showIntro, ready, finish }}>{children}</IntroContext.Provider>
}

export const useIntro = () => useContext(IntroContext)
