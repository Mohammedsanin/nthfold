import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export { gsap, ScrollTrigger, useGSAP }
export const MOTION_OK = '(prefers-reduced-motion: no-preference)'
export const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
/** Seconds the opening seal takes before the hero starts moving. */
export const INTRO_S = 1.35
