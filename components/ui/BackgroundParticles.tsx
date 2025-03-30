'use client'

import { useEffect, useState, useMemo } from 'react'
import { motion } from 'framer-motion'

interface ParticleGroup {
  id: string;
  count: number;
  size: number;
  duration: number;
  extraParticles?: number;
  extraSize?: number;
  color?: string;
}

// Constants
const SPACING = 2560;
const ANIMATION_TIMES = {
  time1: 60,
  time2: 120,
  time3: 180, 
  time4: 200
};

// Mobile constants (faster animations, fewer particles)
const MOBILE_ANIMATION_TIMES = {
  time1: 45,
  time2: 90,
  time3: 135,
  time4: 150
};

// Limit shadow count for better performance
const MAX_SHADOWS_PER_GROUP = 500;
const MOBILE_MAX_SHADOWS = 250;

export function BackgroundParticles() {
  const [mounted, setMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  
  // Move all particle generation logic to a useMemo hook
  const { particleGroups, generateParticleShadows } = useMemo(() => {
    // Helper function to generate random particle shadows with a limit
    const generateShadows = (count: number, colors: string[] = ['#fff']): string => {
      const maxShadows = isMobile ? MOBILE_MAX_SHADOWS : MAX_SHADOWS_PER_GROUP;
      const actualCount = Math.min(count, maxShadows);
      let shadows = '0px 0px ' + colors[0];
      
      for (let i = 0; i < actualCount; i++) {
        const x = Math.floor(Math.random() * SPACING);
        const y = Math.floor(Math.random() * SPACING);
        const color = colors[Math.floor(Math.random() * colors.length)];
        shadows += `, ${x}px ${y}px ${color}`;
      }
      
      return shadows;
    };
    
    // Add subtle color variations
    const whiteShades = ['#fff', '#f8f8ff', '#fafafa', '#f0f8ff'];
    const blueShades = ['#e6f0ff', '#cce0ff', '#b3d1ff', '#99c2ff'];
    const pinkShades = ['#ffe6f2', '#ffcce6', '#ffb3d9', '#ff99cc'];
    const allColors = [...whiteShades, ...blueShades, ...pinkShades];
    
    // Calculate particle groups - only once at component mount
    const mobileFactor = isMobile ? 0.6 : 1;
    const times = isMobile ? MOBILE_ANIMATION_TIMES : ANIMATION_TIMES;
    
    const groups: ParticleGroup[] = [
      { 
        id: 'particle-1', 
        count: Math.floor(500 * mobileFactor), 
        size: 2, 
        duration: times.time1, 
        extraParticles: Math.floor(400 * mobileFactor), 
        extraSize: 2,
        color: whiteShades.join(',')
      },
      { 
        id: 'particle-2', 
        count: Math.floor(400 * mobileFactor), 
        size: 2, 
        duration: times.time2, 
        extraParticles: Math.floor(300 * mobileFactor), 
        extraSize: 3,
        color: blueShades.join(',')
      },
      { 
        id: 'particle-3', 
        count: Math.floor(450 * mobileFactor), 
        size: 3, 
        duration: times.time3, 
        extraParticles: Math.floor(500 * mobileFactor), 
        extraSize: 3,
        color: pinkShades.join(',')
      },
      { 
        id: 'particle-4', 
        count: Math.floor(500 * mobileFactor), 
        size: 1, 
        duration: times.time4, 
        extraParticles: Math.floor(350 * mobileFactor), 
        extraSize: 1,
        color: allColors.join(',')
      },
      { 
        id: 'particle-special', 
        count: Math.floor(50 * mobileFactor), 
        size: 4, 
        duration: times.time1 * 1.5, 
        extraParticles: Math.floor(25 * mobileFactor), 
        extraSize: 6,
        color: '#fff'
      }
    ];
    
    return { particleGroups: groups, generateParticleShadows: generateShadows };
  }, [isMobile]);
  
  // Check if device is mobile - this is a separate effect to avoid hooks rule violations
  useEffect(() => {
    // Safe check for window object
    if (typeof window === 'undefined') return;
    
    const checkIfMobile = () => {
      const isMobileDevice = window.matchMedia('(max-width: 768px)').matches || 
                            window.matchMedia('(hover: none) and (pointer: coarse)').matches || 
                            'ontouchstart' in window;
      setIsMobile(isMobileDevice);
    };
    
    checkIfMobile();
    
    // Handle resize events
    window.addEventListener('resize', checkIfMobile);
    return () => window.removeEventListener('resize', checkIfMobile);
  }, []);
  
  // Handle style injection - separate from other effects
  useEffect(() => {
    if (typeof document === 'undefined') return;
    
    const styleElements: HTMLStyleElement[] = [];
    
    // Generate all the particle shadows once and inject them
    particleGroups.forEach(group => {
      // Get colors array from color string
      const colors = (group.color || '#fff').split(',');
      
      // Create shadow strings and store in style elements
      const mainShadow = generateParticleShadows(group.count, colors);
      const afterShadow = generateParticleShadows(group.extraParticles || 0, colors);
      
      // Create and append style elements for each particle group
      const styleElement = document.createElement('style');
      styleElement.textContent = `
        .${group.id} {
          box-shadow: ${mainShadow};
        }
        .${group.id}-after {
          box-shadow: ${afterShadow};
        }
        
        /* Add glow effect for special particles */
        ${group.id === 'particle-special' ? `
          .${group.id}, .${group.id}-after {
            filter: blur(0.8px);
          }
        ` : ''}
      `;
      document.head.appendChild(styleElement);
      styleElements.push(styleElement);
    });
    
    // Cleanup styles when component unmounts
    return () => {
      styleElements.forEach(element => {
        if (element.parentNode) {
          element.parentNode.removeChild(element);
        }
      });
    };
  }, [particleGroups, generateParticleShadows]);
  
  // Component mounted state handling - must be a separate effect
  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);
  
  // Important: Prevent rendering anything during SSR
  if (typeof window === 'undefined') return null;
  
  // Don't render until client-side mounting is complete
  if (!mounted) return null;

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      <div className="animation-wrapper">
        {particleGroups.map(group => (
          <div key={group.id} className="particle-container">
            <motion.div
              className={`particle ${group.id}`}
              style={{
                height: `${group.size}px`,
                width: `${group.size}px`,
                background: 'transparent',
                borderRadius: '50%',
                position: 'absolute'
              }}
              animate={{
                y: [`0px`, `-${SPACING}px`]
              }}
              transition={{
                duration: group.duration,
                repeat: Infinity,
                ease: "linear"
              }}
            />
            
            {/* Use separate div for the after particles */}
            <motion.div
              className={`particle ${group.id}-after`}
              style={{
                position: 'absolute',
                top: `${SPACING}px`,
                height: `${group.extraSize}px`,
                width: `${group.extraSize}px`,
                background: 'transparent',
                borderRadius: '50%'
              }}
              animate={{
                y: [`0px`, `-${SPACING}px`]
              }}
              transition={{
                duration: group.duration,
                repeat: Infinity,
                ease: "linear"
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}