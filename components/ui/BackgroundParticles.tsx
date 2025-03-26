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
  color: string // Added color property for variety
}

// Optimized particle with React.memo to prevent re-renders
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
  
  // Create particles with color variety
  const particles = useMemo(() => {
    // Further reduced to 80 particles for better performance
    const particleCount = 80;
    const newParticles: Particle[] = [];
    
    // Color variations for visual interest
    const colors = [
      'hsl(180, 100%, 80%)', // Default cyan
      'hsl(320, 100%, 80%)', // Pink
      'hsl(220, 100%, 80%)', // Blue
      'hsl(140, 100%, 80%)', // Green
    ];
    
    for (let i = 0; i < particleCount; i++) {
      const size = Math.random() * 5 + 2; // smaller size range for better performance
      const startPositionX = Math.random() * 100;
      const startPositionY = Math.random() * 10 + 100;
      const endX = Math.random() * 100;
      const endY = -(startPositionY + Math.random() * 30);
      const duration = 28000 + Math.random() * 9000;
      const delay = Math.random() * 37000;
      const scaleDelay = Math.random() * 4000;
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
    
    // Check for reduced motion preference
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setIsReducedMotion(mediaQuery.matches);
    
    const handleReducedMotionChange = (e: MediaQueryListEvent) => {
      setIsReducedMotion(e.matches);
    };
    
    // Add event listeners with passive flag for performance
    window.addEventListener('resize', updateWindowSize, { passive: true });
    mediaQuery.addEventListener('change', handleReducedMotionChange);
    
    return () => {
      window.removeEventListener('resize', updateWindowSize);
      mediaQuery.removeEventListener('change', handleReducedMotionChange);
    };
  }, [updateWindowSize]);
  
  // Only render particles that are likely to be visible soon
  const visibleParticles = useMemo(() => {
    if (!mounted || windowSize.width === 0 || isReducedMotion) return [];
    
    // Filter particles for visibility and reduce quantity if on smaller screens
    const scaleFactor = windowSize.width < 768 ? 0.7 : 1;
    
    return particles
      .filter((_, i) => i % Math.round(1/scaleFactor) === 0) // Show fewer particles on smaller screens
      .filter((particle) => {
        // Simple heuristic - only render particles that will be visible soon
        const isNearViewport = 
          particle.delay / 1000 < 10 || // Will be active soon
          particle.startPositionY < 150; // Close to the viewport
        
        return isNearViewport;
      });
  }, [mounted, particles, windowSize, isReducedMotion]);
  
  if (!mounted) return null;

  // Don't render particles if user prefers reduced motion
  if (isReducedMotion) return null;

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {visibleParticles.map((particle) => (
        <ParticleItem key={particle.id} particle={particle} />
      ))}
    </div>
  );
}
