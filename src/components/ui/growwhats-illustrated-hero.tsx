'use client'

import React, { useEffect, useRef, useState } from 'react'
import type { CSSProperties, RefObject, SVGProps } from 'react'
import Link from 'next/link'
import {
  domAnimation,
  LazyMotion,
  m,
  MotionConfig,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react'
import type { MotionStyle, TargetAndTransition, Transition, Variants } from 'motion/react'
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react'

const EASE = [0.22, 1, 0.36, 1] as const
const LOOPS_RUN = 'run'
const LOOPS_REST = 'rest'
const LOOPS_STILL = 'still'

type LoopType = { variants: Variants }

const idleLoop = (frames: string[], transition: Transition): LoopType => ({
  variants: {
    [LOOPS_RUN]: { transform: frames, transition },
    [LOOPS_REST]: { transform: frames[0], transition: { duration: 0 } },
    [LOOPS_STILL]: {
      transform: frames[0].replace(/-?\d+(\.\d+)?(?=px|deg)/g, '0'),
      transition: { duration: 0 },
    },
  },
})

const mirrorLoop = (from: string, to: string, transition: Transition): LoopType =>
  idleLoop([from, to, from], {
    ...transition,
    duration: (transition.duration ?? 0) * 2,
    repeat: Infinity,
    ease: ['easeInOut', 'easeInOut'],
  })

const fillBox = (x: number, y: number) =>
  ({
    transformBox: 'fill-box',
    transformOrigin: `${+(x * 100).toFixed(2)}% ${+(y * 100).toFixed(2)}%`,
  }) as const

const SETTLE: Transition = { duration: 0.45, ease: EASE }

const LEAF_SWAY: TargetAndTransition = {
  rotate: [0, 6, -5, 2, 0],
  transition: { duration: 1.1, ease: 'easeInOut' },
}

const CARD_POP: TargetAndTransition = {
  scale: 1.06,
  y: -6,
  transition: { duration: 0.35, ease: EASE },
}

const SUN_POP: TargetAndTransition = {
  scale: 1.1,
  transition: { duration: 0.35, ease: EASE },
}

const BIRD_BOB: TargetAndTransition = {
  y: [0, -10, 3, -4, 0],
  transition: { duration: 1.2, ease: 'easeInOut' },
}

const plantSway = (amp: number, seed: number): LoopType => {
  const lean = (deg: number) => `rotate(${deg}deg)`
  return mirrorLoop(seed % 2 ? lean(amp) : lean(-amp), seed % 2 ? lean(-amp) : lean(amp), {
    duration: 1.2 + (seed % 5) * 0.35,
    delay: (seed % 4) * 0.25,
  })
}

const SUN_SPIN = idleLoop(['rotate(0deg)', 'rotate(360deg)'], {
  duration: 60,
  repeat: Infinity,
  ease: 'linear',
})

const BIRD_HOVER = mirrorLoop('translateY(-5px)', 'translateY(5px)', { duration: 2.4 })
const WING_FLAP = mirrorLoop('rotate(22deg)', 'rotate(-16deg)', { duration: 1.3 })
const STAR_FLOAT = mirrorLoop('translateY(-4px)', 'translateY(4px)', { duration: 2.6 })

const clamp = (v: number) => Math.min(1, Math.max(-1, v))

function useCursorGaze(anchorRef: RefObject<HTMLElement | null>) {
  const reduce = useReducedMotion()
  const nx = useMotionValue(0)
  const ny = useMotionValue(0)

  const x = useSpring(
    useTransform(nx, (v) => v * 7),
    { stiffness: 170, damping: 26, mass: 0.6 }
  )
  const y = useSpring(
    useTransform(ny, (v) => v * 4),
    { stiffness: 170, damping: 26, mass: 0.6 }
  )

  useEffect(() => {
    const hero = anchorRef.current?.closest('section')
    if (!hero || reduce || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      return
    }

    let r = hero.getBoundingClientRect()
    let stale = false
    const markStale = () => {
      stale = true
    }

    const resizeObserver = new ResizeObserver(markStale)
    resizeObserver.observe(hero)
    window.addEventListener('scroll', markStale, { passive: true })
    window.addEventListener('resize', markStale)

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      if (stale) {
        r = hero.getBoundingClientRect()
        stale = false
      }
      nx.set(clamp(((e.clientX - r.left) / r.width) * 2 - 1))
      ny.set(clamp(((e.clientY - r.top) / r.height) * 2 - 1))
    }

    const handlePointerLeave = () => {
      nx.set(0)
      ny.set(0)
    }

    hero.addEventListener('pointermove', handlePointerMove)
    hero.addEventListener('pointerleave', handlePointerLeave)

    return () => {
      resizeObserver.disconnect()
      window.removeEventListener('scroll', markStale)
      window.removeEventListener('resize', markStale)
      hero.removeEventListener('pointermove', handlePointerMove)
      hero.removeEventListener('pointerleave', handlePointerLeave)
    }
  }, [anchorRef, reduce, nx, ny])

  return { x, y }
}

const HERO_CSS = `
.gw-grain::after {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0.25 0 0 0 0 0.3 0 0 0 0 0.35 0 0 0 0.45 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  mix-blend-mode: multiply;
  opacity: 0.14;
}

.gw-enter {
  animation: gw-enter var(--gw-dur, 0.75s) cubic-bezier(0.22, 1, 0.36, 1) var(--gw-delay, 0s) backwards;
}

@keyframes gw-enter {
  from {
    opacity: 0;
    translate: 0 var(--gw-y, 18px);
    scale: var(--gw-s, 1);
  }
}

@media (prefers-reduced-motion: reduce) {
  .gw-enter {
    animation: none;
  }
}

.gw-piece {
  filter: url(#gw-paper);
}

.gw-touchable * {
  pointer-events: visiblePainted;
}
`

const revealStyle = (delay: number, y: number | string = 16, duration = 0.75): CSSProperties =>
  ({
    '--gw-delay': `${delay}s`,
    '--gw-dur': `${duration}s`,
    '--gw-y': typeof y === 'number' ? `${y}px` : y,
    '--gw-s': 1,
  }) as CSSProperties

function PaperTextureDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" className="absolute">
      <filter id="gw-paper" x="-15%" y="-15%" width="130%" height="130%" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.02 0.025" numOctaves="3" seed="7" result="blotNoise" />
        <feColorMatrix
          in="blotNoise"
          type="matrix"
          values="1 0 0 0 0  1 0 0 0 0  1 0 0 0 0  0 0 0 0 1"
          result="blot"
        />
        <feComposite
          in="SourceGraphic"
          in2="blot"
          operator="arithmetic"
          k1="0.18"
          k2="0.91"
          k3="0"
          k4="0"
          result="blotted"
        />
        <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" seed="3" result="grainNoise" />
        <feColorMatrix
          in="grainNoise"
          type="matrix"
          values="1 0 0 0 0  1 0 0 0 0  1 0 0 0 0  0 0 0 0 1"
          result="grain"
        />
        <feComposite
          in="blotted"
          in2="grain"
          operator="arithmetic"
          k1="0.1"
          k2="0.95"
          k3="0"
          k4="0"
          result="textured"
        />
        <feComposite in="textured" in2="SourceGraphic" operator="in" />
      </filter>
    </svg>
  )
}

function SunSignalOrb({
  eyesStyle,
  ...props
}: SVGProps<SVGSVGElement> & { eyesStyle: MotionStyle }) {
  const spikes = 9
  const outer = [96, 86, 98, 88, 94, 84, 97, 89, 86]
  const inner = 50
  const cx = 110
  const cy = 96

  const points = Array.from({ length: spikes * 2 }, (_, i) => {
    const angle = (i / (spikes * 2)) * Math.PI * 2 - Math.PI / 2
    const r = i % 2 === 0 ? outer[i / 2] : inner
    return `${(cx + Math.cos(angle) * r).toFixed(1)},${(cy + Math.sin(angle) * r).toFixed(1)}`
  }).join(' ')

  return (
    <svg viewBox="0 0 220 192" aria-hidden="true" {...props}>
      <m.g
        whileHover={SUN_POP}
        transition={SETTLE}
        style={{ transformBox: 'view-box', transformOrigin: `${cx}px ${cy}px` }}
      >
        <m.g
          {...SUN_SPIN}
          style={{ transformBox: 'view-box', transformOrigin: `${cx}px ${cy}px` }}
        >
          <polygon points={points} fill="#FF7A59" stroke="#FF7A59" strokeWidth="4" strokeLinejoin="round" />
        </m.g>
        <circle cx={cx} cy={cy} r="54" fill="#FF7A59" />
        <path d="M74 68 C 86 48, 114 42, 134 48 C 110 54, 92 60, 74 68 Z" fill="#FF9A80" />
        {/* Eyes follow the visitor cursor */}
        <m.g fill="#2E475D" style={eyesStyle}>
          <ellipse cx="95" cy="102" rx="6" ry="12" />
          <ellipse cx="125" cy="102" rx="6" ry="12" />
          <circle cx="97" cy="97" r="2.2" fill="#FFFFFF" />
          <circle cx="127" cy="97" r="2.2" fill="#FFFFFF" />
        </m.g>
      </m.g>
    </svg>
  )
}

function MessageBird(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 180 156" aria-hidden="true" {...props}>
      <m.g {...BIRD_HOVER}>
        <m.g whileHover={BIRD_BOB} transition={SETTLE}>
          {/* Tail */}
          <path
            d="M98 102 C 126 100, 152 94, 174 98 C 160 108, 150 112, 144 116 C 156 124, 162 132, 164 138 C 148 136, 136 132, 128 130 C 132 140, 130 148, 126 154 C 112 140, 104 124, 98 102 Z"
            fill="#009E8B"
          />
          {/* Body */}
          <ellipse cx="90" cy="92" rx="48" ry="27" transform="rotate(-12 90 92)" fill="#00BDA5" />
          <path d="M50 98 C 68 114, 100 120, 124 108 C 102 126, 68 122, 50 98 Z" fill="#4CE0CC" />
          {/* Wing */}
          <m.g {...WING_FLAP} style={fillBox(0.1, 0.9)}>
            <path
              d="M68 74 C 78 46, 106 18, 152 6 C 142 22, 142 30, 134 38 C 150 34, 162 36, 166 40 C 152 50, 142 56, 134 62 C 142 64, 148 70, 150 74 C 122 84, 96 86, 68 74 Z"
              fill="#2AD1BC"
            />
          </m.g>
          {/* Head + Coral Beak */}
          <circle cx="46" cy="76" r="23" fill="#00BDA5" />
          <path d="M26 71 L 3 80 L 26 86 Z" fill="#FF7A59" />
          <circle cx="40" cy="71" r="3" fill="#2E475D" />
          <circle cx="41" cy="70" r="1" fill="#FFFFFF" />
        </m.g>
      </m.g>
    </svg>
  )
}

function LeafCluster({
  leaves,
  seedOffset = 0,
  viewBox = '0 0 260 280',
  ...props
}: SVGProps<SVGSVGElement> & {
  leaves: Array<{ x: number; y: number; angle: number; len: number; half: number; fill: string; vein: string }>
  seedOffset?: number
}) {
  const leafPath = (len: number, half: number) =>
    `M0 0 C ${half} ${-len * 0.22} ${half * 0.8} ${-len * 0.7} 0 ${-len} C ${-half * 0.8} ${-len * 0.7} ${-half} ${-len * 0.22} 0 0 Z`

  return (
    <svg viewBox={viewBox} aria-hidden="true" {...props}>
      <m.g {...plantSway(2.5, seedOffset + 1)} style={fillBox(0.5, 1)}>
        {leaves.map((leaf, i) => (
          <g key={i} transform={`translate(${leaf.x} ${leaf.y}) rotate(${leaf.angle})`}>
            <m.g {...plantSway(3.8, i + seedOffset)} style={fillBox(0.5, 1)}>
              <m.g whileHover={LEAF_SWAY} transition={SETTLE} style={{ originX: 0.5, originY: 1 }}>
                <path d={leafPath(leaf.len, leaf.half)} fill={leaf.fill} />
                <path
                  d={`M0 -4 L0 ${-leaf.len * 0.88}`}
                  stroke={leaf.vein}
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </m.g>
            </m.g>
          </g>
        ))}
      </m.g>
    </svg>
  )
}

const LEFT_LEAVES = [
  { x: 54, y: 276, angle: -34, len: 136, half: 24, fill: '#2E475D', vein: '#516F90' },
  { x: 86, y: 276, angle: -14, len: 186, half: 28, fill: '#1F3242', vein: '#516F90' },
  { x: 118, y: 276, angle: 4, len: 228, half: 32, fill: '#2E475D', vein: '#00BDA5' },
  { x: 152, y: 276, angle: 22, len: 162, half: 26, fill: '#009E8B', vein: '#4CE0CC' },
]

const RIGHT_LEAVES = [
  { x: 96, y: 276, angle: -24, len: 160, half: 26, fill: '#009E8B', vein: '#4CE0CC' },
  { x: 130, y: 276, angle: -6, len: 220, half: 32, fill: '#2E475D', vein: '#00BDA5' },
  { x: 164, y: 276, angle: 16, len: 178, half: 28, fill: '#1F3242', vein: '#516F90' },
  { x: 196, y: 276, angle: 34, len: 130, half: 22, fill: '#2E475D', vein: '#516F90' },
]

export function GrowWhatsIllustratedHero() {
  const [loopsRun, setLoopsRun] = useState(true)
  const artRef = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const sunEyesStyle = useCursorGaze(artRef)

  useEffect(() => {
    const el = artRef.current
    if (!el) return
    let onScreen = true
    const sync = () => setLoopsRun(onScreen && !document.hidden)
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting
      sync()
    })
    observer.observe(el)
    document.addEventListener('visibilitychange', sync)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', sync)
    }
  }, [])

  return (
    <LazyMotion features={domAnimation}>
      <style>{HERO_CSS}</style>
      <section className="gw-grain relative isolate flex flex-col w-full overflow-hidden bg-[#FFFFFF] border-b border-[#EAF0F4]">
        {/* Hero Copy */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-10 pb-8 sm:pt-14 sm:pb-10 text-center">
          <div style={revealStyle(0.05, 12)} className="gw-enter mb-5 inline-flex">
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide bg-[#FCECE7] text-[#2E475D] border border-[#FF7A59]/30">
              <Sparkles className="w-3.5 h-3.5 text-[#FF7A59]" />
              AI-Powered Email &amp; WhatsApp Marketing
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-[62px] font-extrabold tracking-tight leading-[1.06] text-[#2E475D] max-w-4xl mx-auto">
            <span className="block overflow-hidden py-0.5">
              <span style={revealStyle(0.12, '100%')} className="gw-enter block">
                Turn Every Conversation
              </span>
            </span>
            <span className="block overflow-hidden py-0.5">
              <span style={revealStyle(0.2, '100%')} className="gw-enter block text-[#FF7A59]">
                Into Growth.
              </span>
            </span>
          </h1>

          <div style={revealStyle(0.28, 14)} className="gw-enter mt-5 max-w-2xl mx-auto">
            <p className="text-base sm:text-lg text-[#516F90] leading-relaxed">
              Send an email first, and automatically trigger a WhatsApp follow-up
              only for unopened or high-intent contacts—protecting your Meta
              WhatsApp budget while maximizing conversions.
            </p>
          </div>

          <div
            style={revealStyle(0.36, 14)}
            className="gw-enter mt-7 flex flex-wrap items-center justify-center gap-4"
          >
            <Link
              href="/start-free"
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#FF7A59] hover:bg-[#E86647] text-white text-sm sm:text-base font-semibold transition-all shadow-xs hover:-translate-y-0.5"
            >
              Start Free
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-rotate-45" />
            </Link>
            <Link
              href="#platform-overview"
              className="inline-flex items-center px-6 py-3.5 rounded-full bg-white hover:bg-[#F5F7F9] text-[#2E475D] border border-[#EAF0F4] text-sm sm:text-base font-semibold transition-colors"
            >
              Explore the Platform
            </Link>
          </div>

          <div
            style={revealStyle(0.42, 10)}
            className="gw-enter mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-xs sm:text-sm text-[#516F90]"
          >
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#00BDA5]" />
              No credit card required
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#00BDA5]" />
              Official WhatsApp Cloud API ready
            </span>
          </div>
        </div>

        {/* Illustrated Conversation Ecosystem */}
        <MotionConfig reducedMotion={reduce ? 'always' : 'never'}>
          <m.div
            ref={artRef}
            animate={reduce ? LOOPS_STILL : loopsRun ? LOOPS_RUN : LOOPS_REST}
            className="relative w-full max-w-[1424px] mx-auto mt-auto select-none pointer-events-none"
          >
            <PaperTextureDefs />

            <div className="relative w-full aspect-[1424/390] sm:aspect-[1424/350] min-h-[210px]">
              {/* Back Horizon Hills + Drifting Data Waves */}
              <div
                style={revealStyle(0.38, 36)}
                className="gw-enter absolute inset-0"
              >
                <svg viewBox="0 0 1424 360" className="w-full h-full block" aria-hidden="true">
                  <clipPath id="gw-hill-left">
                    <path d="M-120 360 L-120 220 C80 185, 240 205, 420 235 C560 260, 620 300, 640 360 Z" />
                  </clipPath>
                  <clipPath id="gw-hill-right">
                    <path d="M740 360 C770 280, 920 215, 1120 200 C1280 188, 1380 205, 1540 220 L1540 360 Z" />
                  </clipPath>

                  {/* Soft Slate-Blue Hills */}
                  <path
                    d="M-120 360 L-120 220 C80 185, 240 205, 420 235 C560 260, 620 300, 640 360 Z"
                    fill="#EAF0F4"
                  />
                  <path
                    d="M740 360 C770 280, 920 215, 1120 200 C1280 188, 1380 205, 1540 220 L1540 360 Z"
                    fill="#EAF0F4"
                  />

                  {/* Subtle Drifting Waves */}
                  <g clipPath="url(#gw-hill-left)" fill="none" stroke="#FFFFFF" strokeWidth="2.5" opacity="0.85">
                    {[245, 285, 325].map((y, idx) => (
                      <m.path
                        key={y}
                        d={`M-200 ${y} q 40 -6 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0`}
                        {...idleLoop(
                          ['translateX(0px)', `translateX(${idx % 2 ? 80 : -80}px)`],
                          { duration: 6 + idx * 1.4, repeat: Infinity, ease: 'linear' }
                        )}
                      />
                    ))}
                  </g>
                  <g clipPath="url(#gw-hill-right)" fill="none" stroke="#FFFFFF" strokeWidth="2.5" opacity="0.85">
                    {[235, 275, 315].map((y, idx) => (
                      <m.path
                        key={y}
                        d={`M680 ${y} q 40 -6 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0`}
                        {...idleLoop(
                          ['translateX(0px)', `translateX(${idx % 2 ? -80 : 80}px)`],
                          { duration: 6.5 + idx * 1.3, repeat: Infinity, ease: 'linear' }
                        )}
                      />
                    ))}
                  </g>

                  {/* Center Ground Mound */}
                  <path
                    d="M360 360 C420 285, 580 262, 712 262 C850 262, 1000 285, 1060 360 Z"
                    fill="#F5F7F9"
                    stroke="#EAF0F4"
                    strokeWidth="2"
                  />

                  {/* Connecting Journey Arc: Email (Left) -> AI Spark -> WhatsApp (Right) */}
                  <path
                    d="M350 220 C520 115, 890 115, 1065 210"
                    fill="none"
                    stroke="#FF7A59"
                    strokeWidth="3"
                    strokeDasharray="8 8"
                    strokeLinecap="round"
                    opacity="0.7"
                  />
                </svg>
              </div>

              {/* Cursor-Following Coral Sun / Signal Orb (Far Left) */}
              <div
                style={{
                  left: '1.5%',
                  top: '18%',
                  width: '15%',
                  ...revealStyle(0.34, -80, 1.1),
                }}
                className="gw-enter gw-piece gw-touchable absolute hidden sm:block"
              >
                <SunSignalOrb
                  eyesStyle={sunEyesStyle}
                  className="w-full h-auto overflow-visible"
                />
              </div>

              {/* Left Growth Foliage */}
              <div
                style={{ left: '7%', bottom: 0, width: '19%', ...revealStyle(0.42, 32) }}
                className="gw-enter gw-piece gw-touchable absolute"
              >
                <LeafCluster leaves={LEFT_LEAVES} seedOffset={2} className="w-full h-auto overflow-visible" />
              </div>

              {/* Left Cut-Paper Email Card */}
              <div
                style={{ left: '16%', top: '28%', width: '17.5%', ...revealStyle(0.48, 28) }}
                className="gw-enter gw-touchable absolute"
              >
                <svg viewBox="0 0 240 170" className="w-full h-auto overflow-visible" aria-hidden="true">
                  <m.g whileHover={CARD_POP} transition={SETTLE} style={{ rotate: '-4deg' }}>
                    <rect x="8" y="14" width="224" height="146" rx="16" fill="#FFFFFF" stroke="#EAF0F4" strokeWidth="3" />
                    <path d="M12 24 L120 96 L228 24" fill="none" stroke="#2E475D" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                    <circle cx="196" cy="34" r="14" fill="#FF7A59" />
                    <path d="M190 34 L194 38 L203 29" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                    <rect x="34" y="112" width="110" height="10" rx="5" fill="#EAF0F4" />
                    <rect x="34" y="130" width="76" height="8" rx="4" fill="#FCECE7" />
                  </m.g>
                </svg>
              </div>

              {/* Center AI Sparkle Node & Budget Saver Pill */}
              <div
                style={{ left: '41%', top: '12%', width: '18%', ...revealStyle(0.56, 20) }}
                className="gw-enter gw-touchable absolute"
              >
                <svg viewBox="0 0 260 140" className="w-full h-auto overflow-visible" aria-hidden="true">
                  <m.g {...STAR_FLOAT}>
                    <m.g whileHover={CARD_POP} transition={SETTLE}>
                      <rect x="10" y="34" width="240" height="72" rx="36" fill="#2E475D" />
                      <circle cx="48" cy="70" r="20" fill="#FF7A59" />
                      <path
                        d="M48 58 L51 67 L60 70 L51 73 L48 82 L45 73 L36 70 L45 67 Z"
                        fill="#FFFFFF"
                      />
                      <text x="80" y="65" fill="#FFFFFF" fontSize="14" fontWeight="700" fontFamily="sans-serif">
                        Email First
                      </text>
                      <text x="80" y="85" fill="#00BDA5" fontSize="12" fontWeight="600" fontFamily="sans-serif">
                        WhatsApp if unopened
                      </text>
                    </m.g>
                  </m.g>
                </svg>
              </div>

              {/* Hovering Teal Message Bird */}
              <div
                style={{ left: '61%', top: '4%', width: '12%', ...revealStyle(0.62, 18) }}
                className="gw-enter gw-piece gw-touchable absolute hidden sm:block"
              >
                <MessageBird className="w-full h-auto overflow-visible" />
              </div>

              {/* Right Cut-Paper WhatsApp Chat Card */}
              <div
                style={{ left: '67%', top: '26%', width: '18%', ...revealStyle(0.52, 28) }}
                className="gw-enter gw-touchable absolute"
              >
                <svg viewBox="0 0 245 170" className="w-full h-auto overflow-visible" aria-hidden="true">
                  <m.g whileHover={CARD_POP} transition={SETTLE} style={{ rotate: '4deg' }}>
                    <path
                      d="M16 14 H228 A16 16 0 0 1 244 30 V132 A16 16 0 0 1 228 148 H52 L22 166 L28 148 H16 A16 16 0 0 1 0 132 V30 A16 16 0 0 1 16 14 Z"
                      fill="#00BDA5"
                    />
                    <rect x="24" y="38" width="160" height="14" rx="7" fill="#FFFFFF" opacity="0.95" />
                    <rect x="24" y="64" width="190" height="12" rx="6" fill="#FFFFFF" opacity="0.75" />
                    <rect x="24" y="88" width="130" height="12" rx="6" fill="#FFFFFF" opacity="0.75" />
                    <rect x="24" y="112" width="96" height="20" rx="10" fill="#2E475D" />
                    <text x="41" y="126" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="sans-serif">
                      98% Open
                    </text>
                    <circle cx="222" cy="22" r="14" fill="#FF7A59" />
                    <text x="217" y="27" fill="#FFFFFF" fontSize="14" fontWeight="800" fontFamily="sans-serif">
                      1
                    </text>
                  </m.g>
                </svg>
              </div>

              {/* Right Growth Foliage */}
              <div
                style={{ right: '4%', bottom: 0, width: '18%', ...revealStyle(0.44, 32) }}
                className="gw-enter gw-piece gw-touchable absolute"
              >
                <LeafCluster leaves={RIGHT_LEAVES} seedOffset={7} className="w-full h-auto overflow-visible" />
              </div>
            </div>
          </m.div>
        </MotionConfig>
      </section>
    </LazyMotion>
  )
}

export default GrowWhatsIllustratedHero
