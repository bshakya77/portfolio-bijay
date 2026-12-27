'use client'

import { useEffect, useRef } from 'react'

type Particle = {
  x: number
  y: number
  radius: number
  alpha: number
  driftX: number
  driftY: number
  phase: number
}

const LIGHT_PARTICLE = 'rgba(95, 105, 115, 0.56)'
const DARK_PARTICLE = 'rgba(220, 228, 235, 0.62)'

export function BackgroundThemes() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const context = canvas.getContext('2d')
    if (!context) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let animationFrame = 0
    let width = 0
    let height = 0
    let particles: Particle[] = []

    const getParticleColor = () =>
      document.documentElement.classList.contains('dark') ? DARK_PARTICLE : LIGHT_PARTICLE

    const createParticles = () => {
      const density = window.innerWidth < 640 ? 260 : 460
      const count = Math.min(density, Math.max(180, Math.round((width * height) / 2600)))

      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.1 + 0.35,
        alpha: Math.random() * 0.55 + 0.18,
        driftX: (Math.random() - 0.5) * 0.12,
        driftY: (Math.random() - 0.5) * 0.12,
        phase: Math.random() * Math.PI * 2,
      }))
    }

    const resize = () => {
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * pixelRatio
      canvas.height = height * pixelRatio
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
      createParticles()
    }

    const draw = (time = 0) => {
      context.clearRect(0, 0, width, height)
      context.fillStyle = getParticleColor()

      particles.forEach((particle) => {
        const pulse = reduceMotion.matches ? 1 : 0.82 + Math.sin(time * 0.00045 + particle.phase) * 0.18
        particle.x += particle.driftX
        particle.y += particle.driftY

        if (particle.x < -4) particle.x = width + 4
        if (particle.x > width + 4) particle.x = -4
        if (particle.y < -4) particle.y = height + 4
        if (particle.y > height + 4) particle.y = -4

        context.globalAlpha = particle.alpha * pulse
        context.beginPath()
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2)
        context.fill()
      })

      context.globalAlpha = 1
      if (!reduceMotion.matches) animationFrame = window.requestAnimationFrame(draw)
    }

    const handleMotionChange = () => {
      window.cancelAnimationFrame(animationFrame)
      draw()
    }

    resize()
    draw()
    window.addEventListener('resize', resize)
    reduceMotion.addEventListener?.('change', handleMotionChange)

    return () => {
      window.cancelAnimationFrame(animationFrame)
      window.removeEventListener('resize', resize)
      reduceMotion.removeEventListener?.('change', handleMotionChange)
    }
  }, [])

  return (
    <div className="background-theme" aria-hidden="true">
      <div className="background-theme__glow background-theme__glow--one" />
      <div className="background-theme__glow background-theme__glow--two" />
      <canvas ref={canvasRef} className="background-theme__particles" />
    </div>
  )
}
