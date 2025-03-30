'use client';

import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';

interface ParticleGroup {
  id: string;
  count: number;
  size: number;
  duration: number;
  extraParticles?: number;
  extraSize?: number;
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

  // Colors for star-like effect
  const colors = [
    'rgba(255, 255, 255, 1)',     // Pure bright white (stars)
    'rgba(210, 230, 255, 0.95)',  // Brighter white-blue
    'rgba(180, 225, 245, 0.9)',   // Enhanced ice-blue
    'rgba(100, 235, 240, 0.95)',  // Brighter cyan-blue glow
    'rgba(150, 215, 255, 0.9)'    // Enhanced sky blue
  ];

  // Function to generate random particle shadows with a limit
  const generateParticleShadows = (count: number): string => {
    const actualCount = Math.min(count, MAX_SHADOWS_PER_GROUP);
    let shadows = '0px 0px #fff';
    
    for (let i = 0; i < actualCount; i++) {
      const x = Math.floor(Math.random() * SPACING);
      const y = Math.floor(Math.random() * SPACING);
      const color = colors[Math.floor(Math.random() * colors.length)];
      shadows += `, ${x}px ${y}px ${color}`;
    }
    
    return shadows;
  };

  // Define our particle groups
  const particleGroups: ParticleGroup[] = [
    { id: 'particle-1', count: 450, size: 2, duration: ANIMATION_TIMES.time1, extraParticles: 400, extraSize: 2 },
    { id: 'particle-2', count: 350, size: 2, duration: ANIMATION_TIMES.time2, extraParticles: 300, extraSize: 3 },
    { id: 'particle-3', count: 400, size: 3, duration: ANIMATION_TIMES.time3, extraParticles: 500, extraSize: 3 },
    { id: 'particle-4', count: 450, size: 1, duration: ANIMATION_TIMES.time4, extraParticles: 350, extraSize: 1 }
  ];

  useEffect(() => {
    setMounted(true);
    
    // Generate all the particle shadows once
    particleGroups.forEach(group => {
      const mainShadow = generateParticleShadows(group.count);
      const afterShadow = generateParticleShadows(group.extraParticles || 0);
      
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
                position: 'absolute',
                filter: 'blur(2px)' // Soft glow effector stronger glow effect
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
                borderRadius: '50%',
                filter: 'blur(2px)' // Soft glow effector stronger glow effect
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
