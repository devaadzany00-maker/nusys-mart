import { useEffect, useState, type ReactNode } from 'react'
import { prefersReducedMotion } from '../../lib/webgl'

export function LiquidDistortionPreview({
  triggerKey,
  children,
}: {
  triggerKey: string
  children: ReactNode
}) {
  const [distorting, setDistorting] = useState(false)

  useEffect(() => {
    if (prefersReducedMotion()) return
    setDistorting(true)
    const timer = window.setTimeout(() => setDistorting(false), 260)
    return () => window.clearTimeout(timer)
  }, [triggerKey])

  return (
    <div className="relative">
      <svg aria-hidden="true" className="pointer-events-none absolute h-0 w-0">
        <defs>
          <filter id="alur-liquid-distortion">
            <feTurbulence type="fractalNoise" baseFrequency="0.015 0.04" numOctaves="2" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="7" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>
      <div className={distorting ? 'liquid-distorting' : 'transition-all duration-300'}>
        {children}
      </div>
    </div>
  )
}
