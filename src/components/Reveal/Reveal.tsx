import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'

type RevealDirection = 'up' | 'left' | 'right'

interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
  direction?: RevealDirection
  amount?: number
  duration?: number
}

const offsets = {
  up: { x: 0, y: 48 },
  left: { x: -64, y: 0 },
  right: { x: 64, y: 0 },
}

function Reveal({
  children,
  className,
  delay = 0,
  direction = 'up',
  amount = 0.25,
  duration = 1.05,
}: RevealProps) {
  const shouldReduceMotion = useReducedMotion()
  const offset = offsets[direction]

  return (
    <motion.div
      className={className}
      initial={
        shouldReduceMotion
          ? { opacity: 0 }
          : {
              opacity: 0,
              x: offset.x,
              y: offset.y,
            }
      }
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
      }}
      viewport={{
        once: true,
        amount,
      }}
      transition={{
        duration: shouldReduceMotion ? 0.2 : duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  )
}

export default Reveal
