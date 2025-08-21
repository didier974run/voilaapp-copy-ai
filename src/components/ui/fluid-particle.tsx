"use client"

import { useEffect, useRef } from "react"

export function FluidParticles({
  particleDensity = 100,
  particleSize = 1,
  particleColor = "#555555",
  activeColor = "#ffffff", 
  maxBlastRadius = 300, 
  hoverDelay = 100,
  interactionDistance = 10,
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const contextRef = useRef<CanvasRenderingContext2D | null>(null)
  const particlesRef = useRef<Particle[]>([])
  const mouseRef = useRef({ x: 0, y: 0, prevX: 0, prevY: 0 })
  const blastRef = useRef({ active: false, x: 0, y: 0, radius: 0, maxRadius: maxBlastRadius })
  const animationRef = useRef<number>(0)
  const hoverTimerRef = useRef<NodeJS.Timeout | null>(null)

  // Particle class with velocity for more fluid movement
  class Particle {
    x: number
    y: number
    size: number
    baseX: number
    baseY: number
    density: number
    color: string
    vx: number
    vy: number
    friction: number
    shape: 'house' | 'camera'

    constructor(x: number, y: number, shape: 'house' | 'camera' = 'house') {
      this.x = x
      this.y = y
      this.baseX = x
      this.baseY = y
      this.size = Math.random() * particleSize + 0.5
      this.density = Math.random() * 3 + 1
      this.color = particleColor
      this.vx = 0
      this.vy = 0
      this.friction = 0.9 - 0.01 * this.density
      this.shape = shape
    }

    draw() {
      if (!contextRef.current) return

      contextRef.current.fillStyle = this.color
      contextRef.current.beginPath()
      contextRef.current.arc(this.x, this.y, this.size, 0, Math.PI * 2)
      contextRef.current.closePath()
      contextRef.current.fill()
    }

    update() {
      if (!contextRef.current) return

      // Apply velocity with friction
      this.x += this.vx
      this.y += this.vy
      this.vx *= this.friction
      this.vy *= this.friction

      // Calculate distance between mouse and particle
      const dx = mouseRef.current.x - this.x
      const dy = mouseRef.current.y - this.y
      const distance = Math.sqrt(dx * dx + dy * dy)

      // Only calculate force if within interaction distance
      if (distance < interactionDistance) {
        const forceDirectionX = dx / distance
        const forceDirectionY = dy / distance
        const force = (interactionDistance - distance) / interactionDistance

        this.x -= forceDirectionX * force * this.density * 0.6
        this.y -= forceDirectionY * force * this.density * 0.6
        this.color = activeColor
      } else {
        // If particle is far from mouse, return to original position with easing
        if (this.x !== this.baseX) {
          const dx = this.x - this.baseX
          this.x -= dx / 20
        }
        if (this.y !== this.baseY) {
          const dy = this.y - this.baseY
          this.y -= dy / 20
        }
        this.color = particleColor
      }

      // Handle blast effect
      if (blastRef.current.active) {
        const blastDx = this.x - blastRef.current.x
        const blastDy = this.y - blastRef.current.y
        const blastDistance = Math.sqrt(blastDx * blastDx + blastDy * blastDy)

        if (blastDistance < blastRef.current.radius) {
          const blastForceX = blastDx / (blastDistance || 1)
          const blastForceY = blastDy / (blastDistance || 1)
          const blastForce = (blastRef.current.radius - blastDistance) / blastRef.current.radius

          this.vx += blastForceX * blastForce * 15
          this.vy += blastForceY * blastForce * 15

          const intensity = Math.min(255, Math.floor(255 - blastDistance))
          this.color = `rgba(${intensity}, 100, 255, 0.8)`
        }
      }

      this.draw()
    }
  }

  // Generate house shape coordinates
  const generateHouseShape = (centerX: number, centerY: number, scale: number = 1) => {
    const points = []
    const size = 80 * scale
    
    // House base (rectangle)
    for (let x = -size/2; x <= size/2; x += 8) {
      for (let y = -size/4; y <= size/2; y += 8) {
        points.push({ x: centerX + x, y: centerY + y })
      }
    }
    
    // Roof (triangle)
    for (let x = -size/2; x <= size/2; x += 8) {
      const roofHeight = (size/2) * (1 - Math.abs(x) / (size/2))
      for (let y = -size/2; y <= -size/4; y += 8) {
        if (y >= -size/2 && y <= -size/4 - roofHeight + size/4) {
          points.push({ x: centerX + x, y: centerY + y })
        }
      }
    }
    
    // Door
    for (let x = -8; x <= 8; x += 4) {
      for (let y = size/4; y <= size/2; y += 4) {
        points.push({ x: centerX + x, y: centerY + y })
      }
    }
    
    // Windows
    const windowPositions = [
      { x: -size/3, y: 0 },
      { x: size/3, y: 0 }
    ]
    
    windowPositions.forEach(window => {
      for (let x = -8; x <= 8; x += 4) {
        for (let y = -8; y <= 8; y += 4) {
          points.push({ x: centerX + window.x + x, y: centerY + window.y + y })
        }
      }
    })
    
    return points
  }

  // Generate camera shape coordinates
  const generateCameraShape = (centerX: number, centerY: number, scale: number = 1) => {
    const points = []
    const size = 60 * scale
    
    // Camera body (rectangle)
    for (let x = -size/2; x <= size/2; x += 6) {
      for (let y = -size/3; y <= size/3; y += 6) {
        points.push({ x: centerX + x, y: centerY + y })
      }
    }
    
    // Lens (circle)
    const lensRadius = size/4
    for (let angle = 0; angle < Math.PI * 2; angle += 0.3) {
      for (let r = 0; r <= lensRadius; r += 4) {
        const x = centerX + size/3 + Math.cos(angle) * r
        const y = centerY + Math.sin(angle) * r
        points.push({ x, y })
      }
    }
    
    // Viewfinder
    for (let x = -size/4; x <= -size/6; x += 4) {
      for (let y = -size/2; y <= -size/3; y += 4) {
        points.push({ x: centerX + x, y: centerY + y })
      }
    }
    
    // Flash
    for (let x = size/6; x <= size/4; x += 4) {
      for (let y = -size/2; y <= -size/3; y += 4) {
        points.push({ x: centerX + x, y: centerY + y })
      }
    }
    
    return points
  }

  // Initialize canvas and particles
  const init = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    contextRef.current = canvas.getContext("2d", { alpha: true })

    if (contextRef.current) {
      contextRef.current.globalCompositeOperation = "lighter"
    }

    const handleResize = () => {
      const pixelRatio = window.devicePixelRatio || 1
      canvas.width = window.innerWidth * pixelRatio
      canvas.height = window.innerHeight * pixelRatio
      canvas.style.width = `${window.innerWidth}px`
      canvas.style.height = `${window.innerHeight}px`

      if (contextRef.current) {
        contextRef.current.scale(pixelRatio, pixelRatio)
      }

      initParticles()
    }

    window.addEventListener("resize", handleResize)
    handleResize()

    // Mouse and touch event handlers
    let lastMoveTime = 0
    const moveThrottle = 10

    window.addEventListener("mousemove", (e) => {
      const now = performance.now()
      if (now - lastMoveTime < moveThrottle) return
      lastMoveTime = now

      const prevX = mouseRef.current.x
      const prevY = mouseRef.current.y
      mouseRef.current = { x: e.x, y: e.y, prevX, prevY }

      const dx = mouseRef.current.x - mouseRef.current.prevX
      const dy = mouseRef.current.y - mouseRef.current.prevY
      const distance = Math.sqrt(dx * dx + dy * dy)

      if (distance < 5) {
        if (hoverTimerRef.current === null) {
          hoverTimerRef.current = setTimeout(() => {
            triggerBlast(e.x, e.y)
          }, hoverDelay)
        }
      } else {
        if (hoverTimerRef.current) {
          clearTimeout(hoverTimerRef.current)
          hoverTimerRef.current = null
        }
      }
    })

    window.addEventListener("touchmove", (e) => {
      if (e.touches[0]) {
        const prevX = mouseRef.current.x
        const prevY = mouseRef.current.y
        mouseRef.current = {
          x: e.touches[0].clientX,
          y: e.touches[0].clientY,
          prevX,
          prevY,
        }
      }
    })

    window.addEventListener("touchstart", (e) => {
      if (e.touches[0]) {
        const x = e.touches[0].clientX
        const y = e.touches[0].clientY

        hoverTimerRef.current = setTimeout(() => {
          triggerBlast(x, y)
        }, hoverDelay)
      }
    })

    window.addEventListener("touchend", () => {
      if (hoverTimerRef.current) {
        clearTimeout(hoverTimerRef.current)
        hoverTimerRef.current = null
      }
    })

    window.addEventListener("click", (e) => {
      triggerBlast(e.x, e.y)
    })

    animate()

    return () => {
      window.removeEventListener("resize", handleResize)
      window.removeEventListener("mousemove", () => {})
      window.removeEventListener("touchmove", () => {})
      window.removeEventListener("touchstart", () => {})
      window.removeEventListener("touchend", () => {})
      window.removeEventListener("click", () => {})
      if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current)
      cancelAnimationFrame(animationRef.current)
    }
  }

  // Trigger blast effect
  const triggerBlast = (x: number, y: number) => {
    blastRef.current = {
      active: true,
      x,
      y,
      radius: 0,
      maxRadius: maxBlastRadius,
    }

    const startTime = performance.now()
    const duration = 300

    const expandBlast = (timestamp: number) => {
      const elapsed = timestamp - startTime
      const progress = Math.min(elapsed / duration, 1)

      const easedProgress = easeOutQuad(progress)
      blastRef.current.radius = easedProgress * blastRef.current.maxRadius

      if (progress < 1) {
        requestAnimationFrame(expandBlast)
      } else {
        setTimeout(() => {
          blastRef.current.active = false
        }, 100)
      }
    }

    requestAnimationFrame(expandBlast)

    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current)
      hoverTimerRef.current = null
    }
  }

  const easeOutQuad = (t: number) => t * (2 - t)

  // Create particles in house and camera shapes
  const initParticles = () => {
    particlesRef.current = []
    const canvas = canvasRef.current
    if (!canvas) return

    const centerX = window.innerWidth / 2
    const centerY = window.innerHeight / 2

    // Create multiple house shapes
    const housePositions = [
      { x: centerX - 200, y: centerY - 50, scale: 0.8 },
      { x: centerX + 100, y: centerY + 80, scale: 0.6 },
      { x: centerX - 300, y: centerY + 100, scale: 0.7 },
      { x: centerX + 250, y: centerY - 80, scale: 0.9 }
    ]

    // Create multiple camera shapes
    const cameraPositions = [
      { x: centerX + 150, y: centerY - 100, scale: 0.8 },
      { x: centerX - 150, y: centerY + 120, scale: 0.7 },
      { x: centerX + 300, y: centerY + 50, scale: 0.6 },
      { x: centerX - 250, y: centerY - 120, scale: 0.9 }
    ]

    // Generate house particles
    housePositions.forEach(pos => {
      const housePoints = generateHouseShape(pos.x, pos.y, pos.scale)
      housePoints.forEach(point => {
        // Add some randomness to make it look more natural
        const randomX = point.x + (Math.random() - 0.5) * 10
        const randomY = point.y + (Math.random() - 0.5) * 10
        particlesRef.current.push(new Particle(randomX, randomY, 'house'))
      })
    })

    // Generate camera particles
    cameraPositions.forEach(pos => {
      const cameraPoints = generateCameraShape(pos.x, pos.y, pos.scale)
      cameraPoints.forEach(point => {
        // Add some randomness to make it look more natural
        const randomX = point.x + (Math.random() - 0.5) * 8
        const randomY = point.y + (Math.random() - 0.5) * 8
        particlesRef.current.push(new Particle(randomX, randomY, 'camera'))
      })
    })

    // Add some random background particles for ambiance
    const backgroundParticleCount = Math.floor((window.innerWidth * window.innerHeight) / (particleDensity * 8))
    for (let i = 0; i < backgroundParticleCount; i++) {
      const x = Math.random() * window.innerWidth
      const y = Math.random() * window.innerHeight
      particlesRef.current.push(new Particle(x, y, 'house'))
    }
  }

  // Animation loop
  const animate = () => {
    const canvas = canvasRef.current
    const ctx = contextRef.current
    if (!canvas || !ctx) return

    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)

    particlesRef.current.forEach((particle) => {
      particle.update()
    })

    animationRef.current = requestAnimationFrame(animate)
  }

  useEffect(() => {
    const cleanup = init()
    return cleanup
  }, [])

  return (
    <div className="">
      <canvas ref={canvasRef} className="absolute inset-0" />
    </div>
  )
}