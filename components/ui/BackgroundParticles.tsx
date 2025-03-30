'use client'

import { useEffect, useState, useRef, useCallback } from 'react'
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
  const shadowsRef = useRef<Record<string, string>>({});
  
  // Function to generate random particle shadows with a limit
  const generateParticleShadows = useCallback((count: number, colors: string[] = ['#fff']): string => {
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
  }, [isMobile]);
  
  // Check if the device is mobile
  const checkIfMobile = useCallback(() => {
    if (typeof window !== 'undefined') {
      const isMobileDevice = window.matchMedia('(max-width: 768px)').matches || 
                          window.matchMedia('(hover: none) and (pointer: coarse)').matches || 
                          'ontouchstart' in window;
      setIsMobile(isMobileDevice);
      return isMobileDevice;
    }
    return false;
  }, []);

  // Get appropriate particle configurations based on device
  const getParticleGroups = useCallback((): ParticleGroup[] => {
    const isDeviceMobile = checkIfMobile();
    const times = isDeviceMobile ? MOBILE_ANIMATION_TIMES : ANIMATION_TIMES;
    
    // Particle count reduction for mobile
    const mobileFactor = isDeviceMobile ? 0.6 : 1;
    
    // Add subtle color variations
    const whiteShades = ['#fff', '#f8f8ff', '#fafafa', '#f0f8ff'];
    const blueShades = ['#e6f0ff', '#cce0ff', '#b3d1ff', '#99c2ff'];
    const pinkShades = ['#ffe6f2', '#ffcce6', '#ffb3d9', '#ff99cc'];
    
    // Use all color types for a subtle cosmic effect
    const allColors = [...whiteShades, ...blueShades, ...pinkShades];
    
    return [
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
      // Special larger, slower particles for visual interest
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
  }, [checkIfMobile]);
  
  useEffect(() => {
    setMounted(true);
    const particleGroups: ParticleGroup[] = getParticleGroups();
    
    // Generate all the particle shadows once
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
      
      // Store reference to remove on unmount
      shadowsRef.current[group.id] = styleElement.textContent;
    });
    
    // Handle resize events to optimize for orientation changes
    const handleResize = () => {
      // Just update the isMobile state - we don't regenerate particles
      // to avoid performance issues, but future renders will use the correct setup
      checkIfMobile();
    };
    
    window.addEventListener('resize', handleResize);
    
    // Cleanup styles when component unmounts
    return () => {
      const styles = document.querySelectorAll('style');
      styles.forEach(style => {
        particleGroups.forEach(group => {
          if (style.textContent?.includes(group.id)) {
            style.remove();
          }
        });
      });
      window.removeEventListener('resize', handleResize);
    };
  }, [generateParticleShadows, getParticleGroups, checkIfMobile]);
  
  if (!mounted) return null;

  // Get current particle groups based on device type
  const particleGroups: ParticleGroup[] = getParticleGroups();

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