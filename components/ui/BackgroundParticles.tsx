'use client'

import { useEffect, useState, useMemo, memo } from 'react'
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
  color: string
}

// Optimized particle with React.memo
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
          ${particle.color}, 
          ${particle.color} 10%, 
          hsla(0, 0%, 100%, 0) 56%)`,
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
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  
  // Reduce particle count from 80 to 50 for better performance
  const particles = useMemo(() => {
    const particleCount = 50;
    const newParticles: Particle[] = [];
    
    const colors = [
      'hsl(180, 100%, 80%)', // Cyan
      'hsl(320, 100%, 80%)', // Pink
      'hsl(220, 100%, 80%)', // Blue
    ];
    
    for (let i = 0; i < particleCount; i++) {
      const size = Math.random() * 4 + 2; // Smaller particles
      const startPositionX = Math.random() * 100;
      const startPositionY = Math.random() * 10 + 100;
      const endX = Math.random() * 100;
      const endY = -(startPositionY + Math.random() * 20);
      const duration = 30000 + Math.random() * 5000;
      const delay = Math.random() * 30000;
      const scaleDelay = Math.random() * 3000;
      const color = colors[Math.floor(Math.random() * colors.length)];
      
      newParticles.push({
        id: i,
        size,
        startPositionX,
        startPositionY,
        endX,
        endY,
        duration,
        delay,
        scaleDelay,
        color
      });
    }
    
    return newParticles;
  }, []);
  
  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    setMounted(true);
    
    // Update window dimensions
    const updateWindowSize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight
      });
    };
    
    updateWindowSize();
    
    // Check for reduced motion preference
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setIsReducedMotion(mediaQuery.matches);
    
    const handleReducedMotionChange = (e: MediaQueryListEvent) => {
      setIsReducedMotion(e.matches);
    };
    
    // Add event listeners with passive flag
    window.addEventListener('resize', updateWindowSize, { passive: true });
    mediaQuery.addEventListener('change', handleReducedMotionChange);
    
    return () => {
      window.removeEventListener('resize', updateWindowSize);
      mediaQuery.removeEventListener('change', handleReducedMotionChange);
    };
  }, []);
  
  // Filter visible particles for better performance
  const visibleParticles = useMemo(() => {
    if (!mounted || windowSize.width === 0 || isReducedMotion) return [];
    
    // Show fewer particles on smaller screens
    const scaleFactor = windowSize.width < 768 ? 0.5 : 
                       windowSize.width < 1024 ? 0.7 : 1;
    
    return particles
      .filter((_, i) => i % Math.round(1/scaleFactor) === 0)
      .filter(particle => {
        return particle.delay / 1000 < 8 || particle.startPositionY < 120;
      });
  }, [mounted, particles, windowSize, isReducedMotion]);
  
  if (!mounted || isReducedMotion) return null;

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {visibleParticles.map((particle) => (
        <ParticleItem key={particle.id} particle={particle} />
      ))}
    </div>
  );
}
