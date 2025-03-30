'use client'

import { useEffect, useState, useRef } from 'react'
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
  time1: 75,
  time2: 120,
  time3: 180, 
  time4: 200
};

// Limit shadow count for better performance
const MAX_SHADOWS_PER_GROUP = 500;

export function BackgroundParticles() {
  const [mounted, setMounted] = useState(false);
  const shadowsRef = useRef<Record<string, string>>({});
  
  // Function to generate random particle shadows with a limit
  const generateParticleShadows = (count: number, color: string = '#fff'): string => {
    const actualCount = Math.min(count, MAX_SHADOWS_PER_GROUP);
    let shadows = `0px 0px ${color}`;
    
    for (let i = 0; i < actualCount; i++) {
      const x = Math.floor(Math.random() * SPACING);
      const y = Math.floor(Math.random() * SPACING);
      shadows += `, ${x}px ${y}px ${color}`;
    }
    
    return shadows;
  };
  
  // Define our particle groups
  const particleGroups: ParticleGroup[] = [
    { id: 'particle-1', count: 450, size: 2, duration: ANIMATION_TIMES.time1, extraParticles: 400, extraSize: 2, color: 'hsl(60, 100%, 95%)' },
    { id: 'particle-2', count: 350, size: 2, duration: ANIMATION_TIMES.time2, extraParticles: 300, extraSize: 3, color: 'hsl(220, 100%, 85%)' },
    { id: 'particle-3', count: 400, size: 3, duration: ANIMATION_TIMES.time3, extraParticles: 500, extraSize: 3, color: 'hsl(340, 100%, 90%)' },
    { id: 'particle-4', count: 450, size: 1, duration: ANIMATION_TIMES.time4, extraParticles: 350, extraSize: 1, color: 'hsl(200, 100%, 75%)' }
  ];
  
  useEffect(() => {
    setMounted(true);
    
    // Generate all the particle shadows once
    particleGroups.forEach(group => {
      // Create shadow strings and store in style elements
      const color = group.color || '#fff';
      const mainShadow = generateParticleShadows(group.count, color);
      const afterShadow = generateParticleShadows(group.extraParticles || 0, color);
      
      // Create and append style elements for each particle group
      const styleElement = document.createElement('style');
      styleElement.textContent = `
        .${group.id} {
          box-shadow: ${mainShadow};
        }
        .${group.id}-after {
          box-shadow: ${afterShadow};
        }
      `;
      document.head.appendChild(styleElement);
      
      // Store reference to remove on unmount
      shadowsRef.current[group.id] = styleElement.textContent;
    });
    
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
    };
  }, []);
  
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