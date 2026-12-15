import { useState, type MouseEvent, type ReactNode } from 'react'
import { prefersReducedMotion } from '../../lib/webgl'

export function MagneticButton({
  children,
  className = '',
  onClick,
  href,
  target,
  rel,
  type = 'button',
}: {
  children: ReactNode
  className?: string
  onClick?: () => void
  href?: string
  target?: string
  rel?: string
  type?: 'button' | 'submit'
}) {
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  const handleMove = (e: MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion()) return
    const rect = e.currentTarget.getBoundingClientRect()
    const relX = (e.clientX - rect.left) / rect.width - 0.5
    const relY = (e.clientY - rect.top) / rect.height - 0.5
    setOffset({ x: Math.round(relX * 10), y: Math.round(relY * 8) })
  }

  const reset = () => setOffset({ x: 0, y: 0 })

  const style = {
    transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
    transition: 'transform 180ms cubic-bezier(0.22, 1, 0.36, 1)',
  }

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        onMouseMove={handleMove}
        onMouseLeave={reset}
        style={style}
        className={className}
      >
        {children}
      </a>
    )
  }

  return (
    <button
      type={type}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={style}
      className={className}
    >
      {children}
    </button>
  )
}
