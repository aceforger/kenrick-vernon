import { useEffect, useRef } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Books from './components/Books'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animationFrameId
    let sacredGeometries = []
    let inkDrops = []
    let lightParticles = []
    let time = 0

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    // Sacred Geometry - Flower of Life patterns
    class SacredGeometry {
      constructor() {
        this.reset()
      }
      reset() {
        this.x = Math.random() * canvas.width
        this.y = Math.random() * canvas.height
        this.radius = Math.random() * 40 + 20
        this.rotation = Math.random() * 360
        this.rotSpeed = Math.random() * 0.2 - 0.1
        this.opacity = Math.random() * 0.06 + 0.02
        this.petals = 6
        this.life = 0
        this.maxLife = 300 + Math.random() * 400
        this.fadingIn = true
      }
      update() {
        this.rotation += this.rotSpeed
        this.life++
        if (this.fadingIn) {
          this.opacity += 0.0003
          if (this.opacity >= 0.08) this.fadingIn = false
        }
        if (this.life > this.maxLife) {
          this.reset()
          this.opacity = 0.02
          this.fadingIn = true
          this.life = 0
        }
      }
      draw(ctx) {
        ctx.save()
        ctx.translate(this.x, this.y)
        ctx.rotate(this.rotation * Math.PI / 180)
        ctx.globalAlpha = this.opacity
        
        // Draw Flower of Life pattern
        for (let i = 0; i < this.petals; i++) {
          const angle = (i / this.petals) * Math.PI * 2
          const px = Math.cos(angle) * this.radius * 0.5
          const py = Math.sin(angle) * this.radius * 0.5
          
          ctx.beginPath()
          ctx.arc(px, py, this.radius * 0.35, 0, Math.PI * 2)
          ctx.strokeStyle = '#FFD34D'
          ctx.lineWidth = 0.5
          ctx.stroke()
        }
        
        // Center circle
        ctx.beginPath()
        ctx.arc(0, 0, this.radius * 0.3, 0, Math.PI * 2)
        ctx.strokeStyle = '#F97316'
        ctx.lineWidth = 0.5
        ctx.stroke()
        
        ctx.restore()
      }
    }

    // Ancient Ink Drops
    class InkDrop {
      constructor() {
        this.reset()
      }
      reset() {
        this.x = Math.random() * canvas.width
        this.y = Math.random() * canvas.height
        this.radius = 0
        this.maxRadius = Math.random() * 30 + 10
        this.speed = Math.random() * 0.3 + 0.1
        this.opacity = Math.random() * 0.04 + 0.02
        this.growing = true
        this.delay = Math.random() * 200
        this.currentDelay = 0
      }
      update() {
        if (this.currentDelay < this.delay) {
          this.currentDelay++
          return
        }
        if (this.growing) {
          this.radius += this.speed
          if (this.radius >= this.maxRadius) this.growing = false
        } else {
          this.opacity -= 0.0002
          if (this.opacity <= 0) this.reset()
        }
      }
      draw(ctx) {
        if (this.currentDelay < this.delay) return
        const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.radius)
        gradient.addColorStop(0, `rgba(75, 63, 140, ${this.opacity * 2})`)
        gradient.addColorStop(0.5, `rgba(75, 63, 140, ${this.opacity})`)
        gradient.addColorStop(1, `rgba(75, 63, 140, 0)`)
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2)
        ctx.fillStyle = gradient
        ctx.fill()
      }
    }

    // Divine Light Particles
    class LightParticle {
      constructor() {
        this.reset()
        this.y = Math.random() * canvas.height
      }
      reset() {
        this.x = Math.random() * canvas.width
        this.y = canvas.height + 20
        this.size = Math.random() * 2 + 0.5
        this.speedY = Math.random() * 0.6 + 0.3
        this.speedX = Math.random() * 0.4 - 0.2
        this.opacity = Math.random() * 0.6 + 0.2
        this.color = Math.random() > 0.5 ? '255, 211, 77' : '249, 115, 22'
        this.wobble = Math.random() * Math.PI * 2
        this.wobbleSpeed = Math.random() * 0.03 + 0.01
        this.trail = []
        this.maxTrail = 5
      }
      update() {
        this.y -= this.speedY
        this.wobble += this.wobbleSpeed
        this.x += this.speedX + Math.sin(this.wobble) * 0.5
        
        // Add trail
        this.trail.push({ x: this.x, y: this.y, opacity: this.opacity })
        if (this.trail.length > this.maxTrail) this.trail.shift()
        
        if (this.y < -20) {
          this.reset()
          this.trail = []
        }
      }
      draw(ctx) {
        // Draw trail
        for (let i = 0; i < this.trail.length; i++) {
          const t = this.trail[i]
          const trailOpacity = (i / this.trail.length) * this.opacity * 0.3
          ctx.beginPath()
          ctx.arc(t.x, t.y, this.size * 0.5, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(${this.color}, ${trailOpacity})`
          ctx.fill()
        }
        
        // Draw particle
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${this.color}, ${this.opacity})`
        ctx.fill()
        
        // Glow
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size * 3, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${this.color}, ${this.opacity * 0.1})`
        ctx.fill()
        
        // Cross sparkle for brighter particles
        if (this.opacity > 0.5) {
          ctx.strokeStyle = `rgba(255, 255, 255, ${this.opacity * 0.3})`
          ctx.lineWidth = 0.3
          ctx.beginPath()
          ctx.moveTo(this.x - this.size * 3, this.y)
          ctx.lineTo(this.x + this.size * 3, this.y)
          ctx.moveTo(this.x, this.y - this.size * 3)
          ctx.lineTo(this.x, this.y + this.size * 3)
          ctx.stroke()
        }
      }
    }

    for (let i = 0; i < 8; i++) sacredGeometries.push(new SacredGeometry())
    for (let i = 0; i < 6; i++) inkDrops.push(new InkDrop())
    for (let i = 0; i < 45; i++) lightParticles.push(new LightParticle())

    function animate() {
      time++
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      
      // Draw ink drops first (background layer)
      inkDrops.forEach(d => { d.update(); d.draw(ctx) })
      
      // Draw sacred geometry
      sacredGeometries.forEach(g => { g.update(); g.draw(ctx) })
      
      // Draw light particles
      lightParticles.forEach(p => { p.update(); p.draw(ctx) })
      
      // Connect nearby light particles with golden threads
      for (let i = 0; i < lightParticles.length; i++) {
        for (let j = i + 1; j < lightParticles.length; j++) {
          const dx = lightParticles[i].x - lightParticles[j].x
          const dy = lightParticles[i].y - lightParticles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 90) {
            ctx.beginPath()
            ctx.moveTo(lightParticles[i].x, lightParticles[i].y)
            ctx.lineTo(lightParticles[j].x, lightParticles[j].y)
            ctx.strokeStyle = `rgba(255, 211, 77, ${0.06 * (1 - dist / 90)})`
            ctx.lineWidth = 0.4
            ctx.stroke()
          }
        }
      }
      
      animationFrameId = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('resize', resizeCanvas)
    }
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('visible')
      })
    }, { threshold: 0.1 })
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-h-screen bg-deep-indigo relative">
      <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0" style={{ opacity: 0.6 }} />
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <About />
        <Books />
        <Contact />
        <Footer />
      </div>
    </div>
  )
}