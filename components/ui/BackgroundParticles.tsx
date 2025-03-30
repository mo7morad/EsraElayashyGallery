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

  // Enhanced colors for better visibility
  const colors = [
    'rgba(255, 255, 255, 0.9)',    // Bright white (stars)
    'rgba(135, 206, 250, 0.85)',   // Sky blue
    'rgba(70, 130, 255, 0.8)',     // Royal blue
    'rgba(255, 215, 0, 0.75)',     // Gold
    'rgba(255, 69, 0, 0.7)',       // Red-orange
    'rgba(138, 43, 226, 0.8)',     // Purple
    'rgba(0, 255, 255, 0.75)'      // Cyan
  ];

  // Function to generate random particle shadows with a limit and more visible colors
  const generateParticleShadows = (count: number): string => {
    const actualCount = Math.min(count, MAX_SHADOWS_PER_GROUP);
    let shadows = '';  // Remove the default white shadow
    
    for (let i = 0; i < actualCount; i++) {
      const x = Math.floor(Math.random() * SPACING);
      const y = Math.floor(Math.random() * SPACING);
      const color = colors[Math.floor(Math.random() * colors.length)];
      
      if (i === 0) {
        shadows = `${x}px ${y}px ${color}`;
      } else {
        shadows += `, ${x}px ${y}px ${color}`;
      }
    }
    
    return shadows;
  };

  // Define our particle groups with varying sizes for better color visibility
  const particleGroups: ParticleGroup[] = [
    { id: 'particle-1', count: 450, size: 2.5, duration: ANIMATION_TIMES.time1, extraParticles: 400, extraSize: 2.5 },
    { id: 'particle-2', count: 350, size: 3, duration: ANIMATION_TIMES.time2, extraParticles: 300, extraSize: 3 },
    { id: 'particle-3', count: 400, size: 3.5, duration: ANIMATION_TIMES.time3, extraParticles: 500, extraSize: 3.5 },
    { id: 'particle-4', count: 450, size: 2, duration: ANIMATION_TIMES.time4, extraParticles: 350, extraSize: 2 }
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
                filter: 'blur(1.5px) brightness(1.2)'  // Reduced blur, increased brightness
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
                filter: 'blur(1.5px) brightness(1.2)'  // Reduced blur, increased brightness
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