'use client'

import { useEffect, useState, useMemo, memo } from 'react'
import { motion } from 'framer-motion'

interface Particle {
  id: number;
  size: number;
  startPositionX: number;
  startPositionY: number;
  endX: number;
  endY: number;
  duration: number;
  delay: number;
  scaleDelay: number;
  color: string;
}

const ParticleItem = memo(({ particle }: { particle: Particle }) => (
  <motion.div
    className="absolute"
    style={{
      width: `${particle.size}px`,
      height: `${particle.size}px`,
      willChange: 'transform, opacity',
    }}
    initial={{ 
      x: `${particle.startPositionX}vw`, 
      y: `${particle.startPositionY}vh`,
      opacity: 0.9
    }}
    animate={{ 
      x: [`${particle.startPositionX}vw`, `${particle.endX}vw`, `${particle.startPositionX + 2}vw`],
      y: [`${particle.startPositionY}vh`, `${particle.endY}vh`, `${particle.startPositionY - 2}vh`],
      opacity: [0.3, 1, 0.5, 0.8, 0.3], // Twinkling effect
      rotate: [0, 20, 0, -20, 0], // Slight rotation for realism
    }}
    transition={{
      duration: particle.duration / 1000,
      delay: particle.delay / 1000,
      ease: 'easeInOut',
      repeat: Infinity,
    }}
  >
    <motion.div
      className="w-full h-full rounded-full"
      style={{
        backgroundImage: `radial-gradient(
          ${particle.color}, 
          ${particle.color} 20%, 
          rgba(255, 255, 255, 0) 80%)`,
        mixBlendMode: 'screen',
        boxShadow: `0px 0px 10px 2px ${particle.color}`, // Glow effect
      }}
      animate={{ 
        scale: [0.5, 1.8, 0.7, 1.3, 0.5], // Randomized twinkle effect
        opacity: [1, 0.4, 1, 0.6, 1]
      }}
      transition={{
        duration: 4, // Slightly longer to make it feel smooth
        delay: particle.scaleDelay / 1000,
        repeat: Infinity,
        ease: 'easeInOut'
      }}
    />
  </motion.div>
));

ParticleItem.displayName = 'ParticleItem';


export function BackgroundParticles() {
  const [mounted, setMounted] = useState(false);
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });
  const [isReducedMotion, setIsReducedMotion] = useState(false);

  const particles = useMemo(() => {
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    const particleCount = isMobile ? 25 : 65; // Reduced from 65 for mobile
    const colors = [
      'hsl(190, 90%, 65%)',
      'hsl(270, 70%, 72%)',
      'hsl(330, 75%, 60%)',
      'hsl(220, 80%, 55%)',
      'hsl(260, 90%, 65%)'
    ];

    return Array.from({ length: particleCount }, (_, i) => {
      const size = Math.random() * 5 + 2;
      return {
        id: i,
        size,
        startPositionX: Math.random() * 100,
        startPositionY: Math.random() * 10 + 95,
        endX: Math.random() * 100,
        endY: -(Math.random() * 20),
        duration: 35000 + Math.random() * 5000,
        delay: Math.random() * 15000,
        scaleDelay: Math.random() * 2500,
        color: colors[Math.floor(Math.random() * colors.length)],
      };
    });
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    setMounted(true);

    const updateWindowSize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };
    updateWindowSize();

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setIsReducedMotion(mediaQuery.matches);
    mediaQuery.addEventListener('change', (e) => setIsReducedMotion(e.matches));

    window.addEventListener('resize', updateWindowSize);

    return () => {
      window.removeEventListener('resize', updateWindowSize);
      mediaQuery.removeEventListener('change', (e) => setIsReducedMotion(e.matches));
    };
  }, []);

  const visibleParticles = useMemo(() => {
    if (!mounted || windowSize.width === 0 || isReducedMotion) return [];
    const scaleFactor = 
      windowSize.width < 640 ? 0.4 : 
      windowSize.width < 768 ? 0.6 : 
      windowSize.width < 1024 ? 0.75 : 1;
    return particles.filter((_, i) => i % Math.round(1 / scaleFactor) === 0);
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
