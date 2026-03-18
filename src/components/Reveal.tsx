'use client'

import { useReveal } from '@/hooks/useReveal'

interface Props {
  children: React.ReactNode
  delay?: 0 | 1 | 2 | 3
  className?: string
  tag?: keyof React.JSX.IntrinsicElements
}

const DELAY_MAP = ['', 'reveal--d1', 'reveal--d2', 'reveal--d3'] as const

export default function Reveal({ children, delay = 0, className = '', tag: Tag = 'div' }: Props) {
  const { ref, visible } = useReveal()
  const cls = [
    'reveal',
    DELAY_MAP[delay],
    visible ? 'reveal--visible' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    // @ts-expect-error dynamic tag
    <Tag ref={ref} className={cls}>
      {children}
    </Tag>
  )
}
