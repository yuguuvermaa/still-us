import { m } from 'framer-motion'
import type { ReactNode } from 'react'

export const ease = [0.22, 0.7, 0.2, 1] as const

/** Text arriving as she scrolls to it. Reduced motion turns the movement off (see App). */
export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 1.1, delay, ease }}
    >
      {children}
    </m.div>
  )
}
