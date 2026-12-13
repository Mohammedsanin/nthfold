import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export const MOTION_OK = '(prefers-reduced-motion: no-preference)'
export const EASE_EXPO = [0.16, 1, 0.3, 1] as const
export const EASE_FOLD = [0.76, 0, 0.24, 1] as const

export { gsap, ScrollTrigger, useGSAP }

