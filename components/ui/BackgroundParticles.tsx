'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

interface Particle {
  id: number
  size: number
  startPositionX: number
  startPositionY: number
  duration: number
  delay: number
  scaleDelay: number
}

export function BackgroundParticles() {
  const [particles, setParticles] = useState<Particle[]>([])
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    
    // Responsive particle count based on screen width
    const getParticleCount = () => {
      if (typeof window !== 'undefined') {
        const width = window.innerWidth;
        if (width < 640) return 100; // Mobile
        if (width < 1024) return 150; // Tablet
        return 200; // Desktop
      }
      return 150; // Default fallback
    };
    
    // Generate particles on mount
    const particleCount = getParticleCount()
    const newParticles: Particle[] = []
    
    for (let i = 0; i < particleCount; i++) {
      const size = Math.random() * 8 + 2 // between 2 and 10
      const startPositionX = Math.random() * 100 // 0-100vw
      const startPositionY = Math.random() * 10 + 100 // 100-110vh (below screen)
      const duration = 28000 + Math.random() * 9000 // 28-37s
      const delay = Math.random() * 37000 // 0-37s
      const scaleDelay = Math.random() * 4000 // 0-4s
      
      newParticles.push({
        id: i,
        size,
        startPositionX,
        startPositionY,
        duration,
        delay,
        scaleDelay
      })
    }
    
    setParticles(newParticles)
  }, [])
  
  if (!mounted) return null

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute"
          style={{
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            transform: `translateY(-10vh)`,
          }}
          initial={{ 
            x: `${particle.startPositionX}vw`, 
            y: `${particle.startPositionY}vh` 
          }}
          animate={{ 
            x: `${Math.random() * 100}vw`,
            y: `-${particle.startPositionY + Math.random() * 30}vh` 
          }}
          transition={{
            duration: particle.duration / 1000,
            delay: particle.delay / 1000,
            ease: "linear",
            repeat: Infinity,
          }}
        >
          <motion.div
            className="w-full h-full rounded-full"
            style={{
              backgroundImage: `radial-gradient(
                hsl(180, 100%, 80%), 
                hsl(180, 100%, 80%) 10%, 
                hsla(180, 100%, 80%, 0) 56%)`,
              mixBlendMode: "screen",
            }}
            animate={{ 
              scale: [0.4, 2.2, 0.4],
              opacity: [1, 0.7, 1]
            }}
            transition={{
              duration: 2,
              delay: particle.scaleDelay / 1000,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        </motion.div>
      ))}
    </div>
  )
}