'use client'

import { useEffect, useRef } from 'react'

const PALETTE: [number, number, number][] = [
  [200, 150, 42],
  [232, 184, 75],
  [192, 74,  26],
  [245, 223, 160],
  [255, 200, 80],
]

interface Particle {
  x: number; y: number
  size: number; vy: number; vx: number
  life: number; decay: number; glow: boolean
  color: [number, number, number]
  wobble: number; ws: number
}

function createParticle(W: number, H: number, rand: boolean): Particle {
  return {
    x: Math.random() * W,
    y: rand ? Math.random() * H : H + 8,
    size:   Math.random() * 2.2 + 0.4,
    vy:    -(Math.random() * 0.45 + 0.08),
    vx:    (Math.random() - 0.5) * 0.22,
    life:   1,
    decay:  Math.random() * 0.0018 + 0.0004,
    glow:   Math.random() > 0.62,
    color:  PALETTE[Math.floor(Math.random() * PALETTE.length)],
    wobble: Math.random() * Math.PI * 2,
    ws:     Math.random() * 0.028 + 0.008,
  }
}

export default function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mouseRef  = useRef({ x: -9999, y: -9999 })

  useEffect(() => {
    const canvas = canvasRef.current!
    const ctx    = canvas.getContext('2d')!
    let W = 0, H = 0
    let particles: Particle[] = []
    let rafId: number

    const resize = () => {
      W = canvas.width  = window.innerWidth
      H = canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const onMove = (e: MouseEvent) => { mouseRef.current = { x: e.clientX, y: e.clientY } }
    document.addEventListener('mousemove', onMove)

    particles = Array.from({ length: 95 }, () => createParticle(W, H, true))

    const drawLines = () => {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const p1 = particles[i], p2 = particles[j]
          const dx = p1.x - p2.x, dy = p1.y - p2.y
          const d  = Math.sqrt(dx * dx + dy * dy)
          if (d < 110) {
            ctx.save()
            ctx.globalAlpha = ((110 - d) / 110) * 0.055 * Math.min(p1.life, p2.life)
            ctx.strokeStyle = 'rgba(200,150,42,1)'
            ctx.lineWidth   = 0.5
            ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.stroke()
            ctx.restore()
          }
        }
      }
    }

    const updateParticle = (p: Particle): Particle => {
      p.wobble += p.ws
      p.x += p.vx + Math.sin(p.wobble) * 0.28
      p.y += p.vy
      p.life -= p.decay
      const dx = p.x - mouseRef.current.x
      const dy = p.y - mouseRef.current.y
      const d  = Math.sqrt(dx * dx + dy * dy)
      if (d < 130) { const f = (130 - d) / 130 * 0.55; p.x += dx / d * f; p.y += dy / d * f }
      if (p.life <= 0 || p.y < -10) return createParticle(W, H, false)
      return p
    }

    const drawParticle = (p: Particle) => {
      const [r, g, b] = p.color
      ctx.save(); ctx.globalAlpha = p.life * 0.65
      if (p.glow) {
        const gr = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 5)
        gr.addColorStop(0,   `rgba(${r},${g},${b},.9)`)
        gr.addColorStop(0.5, `rgba(${r},${g},${b},.22)`)
        gr.addColorStop(1,   `rgba(${r},${g},${b},0)`)
        ctx.fillStyle = gr
        ctx.beginPath(); ctx.arc(p.x, p.y, p.size * 5, 0, Math.PI * 2); ctx.fill()
      } else {
        ctx.fillStyle = `rgba(${r},${g},${b},.85)`
        ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill()
      }
      ctx.restore()
    }

    const loop = () => {
      ctx.clearRect(0, 0, W, H)
      drawLines()
      particles = particles.map(p => { const np = updateParticle(p); drawParticle(np); return np })
      rafId = requestAnimationFrame(loop)
    }
    loop()

    return () => {
      window.removeEventListener('resize', resize)
      document.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(rafId)
    }
  }, [])

  return <canvas id="particle-canvas" ref={canvasRef} />
}
