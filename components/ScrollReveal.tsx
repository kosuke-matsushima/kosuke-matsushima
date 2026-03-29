'use client'

import { useEffect, useRef, useState, ReactNode, HTMLAttributes } from 'react'

type ScrollRevealProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode
  className?: string
  delay?: number
  duration?: number
  translateX?: number
  translateY?: number
  scaleX?: number
  scaleY?: number
  transformOrigin?: string
  easing?: string
}

export default function ScrollReveal({
  children,
  className = '',
  delay = 200,
  duration = 1400,
  translateX = 0,
  translateY = 0,
  scaleX,
  scaleY,
  transformOrigin,
  easing = 'ease-out',
  ...rest
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(el)
        }
      },
      { threshold: 0.1 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const initialTransform = scaleX !== undefined
    ? `scale(${scaleX}, ${scaleY ?? 1})`
    : `translate(${translateX}px, ${translateY}px)`

  return (
    <div
      ref={ref}
      className={className}
      {...rest}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'none' : initialTransform,
        transformOrigin: transformOrigin,
        transition: `opacity ${duration}ms ${easing} ${delay}ms, transform ${duration}ms ${easing} ${delay}ms`,
      }}
    >
      {children}
    </div>
  )
}
