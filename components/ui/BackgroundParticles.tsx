'use client'

import { useEffect, useState, useMemo, useCallback, memo } from 'react'
import { motion } from 'framer-motion'

interface Particle {
  id: number
  size: number
  startPositionX: number
  startPositionY: number
  endX: number
  endY: number
  duration: number
  delay: number
  scaleDelay: number
}

// Wrapped in memo to prevent unnecessary re-renders
const ParticleItem = memo(({ particle }: { particle: Particle }) => (
  <motion.div
    className="absolute"
    style={{
      width: `${particle.size}px`,
      height: `${particle.size}px`,
      transform: `translateY(-10vh)`,
      willChange: 'transform',
    }}
    initial={{ 
      x: `${particle.startPositionX}vw`, 
      y: `${particle.startPositionY}vh` 
    }}
    animate={{ 
      x: `${particle.endX}vw`,
      y: `${particle.endY}vh` 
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
        willChange: 'transform, opacity',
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
));

ParticleItem.displayName = 'ParticleItem';

export function BackgroundParticles() {
  const [mounted, setMounted] = useState(false);
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });
  
  // Create particles only once with useMemo
  const particles = useMemo(() => {
    // Reduced from 200 to 100 particles for better performance
    const particleCount = 100;
    const newParticles: Particle[] = [];
    
    for (let i = 0; i < particleCount; i++) {
      const size = Math.random() * 6 + 2; // slightly smaller size range
      const startPositionX = Math.random() * 100;
      const startPositionY = Math.random() * 10 + 100;
      const endX = Math.random() * 100;
      const endY = -(startPositionY + Math.random() * 30);
      const duration = 28000 + Math.random() * 9000;
      const delay = Math.random() * 37000;
      const scaleDelay = Math.random() * 4000;
      
      newParticles.push({
        id: i,
        size,
        startPositionX,
        startPositionY,
        endX,
        endY,
        duration,
        delay,
        scaleDelay
      });
    }
    
    return newParticles;
  }, []);
  
  // Track window size for windowing optimization
  const updateWindowSize = useCallback(() => {
    if (typeof window !== 'undefined') {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight
      });
    }
  }, []);
  
  useEffect(() => {
    setMounted(true);
    updateWindowSize();
    
    // Add resize listener
    window.addEventListener('resize', updateWindowSize);
    return () => window.removeEventListener('resize', updateWindowSize);
  }, [updateWindowSize]);
  
  // Only render particles that are likely to be visible soon (simple windowing)
  const visibleParticles = useMemo(() => {
    if (!mounted || windowSize.width === 0) return [];
    
    return particles.filter((particle) => {
      // Simple heuristic - only render particles that will be visible soon
      // This is a simplified approach; for complex scenarios consider react-window or react-virtualized
      const isNearViewport = 
        particle.delay / 1000 < 10 || // Will be active soon
        particle.startPositionY < 150; // Close to the viewport
      
      return isNearViewport;
    });
  }, [mounted, particles, windowSize]);
  
  if (!mounted) return null;

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {visibleParticles.map((particle) => (
        <ParticleItem key={particle.id} particle={particle} />
      ))}
    </div>
  );
}
