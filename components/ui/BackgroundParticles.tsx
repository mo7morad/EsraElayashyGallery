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
  const [particles, setParticles] = useState<JSX.Element[]>([]);

  // Enhanced colors with higher opacity for better visibility
  const colors = [
    '#ffffff',  // White
    '#63b8ff',  // Sky blue
    '#4169e1',  // Royal blue
    '#ffd700',  // Gold
    '#ff4500',  // Red-orange
    '#8a2be2',  // Purple
    '#00ffff',  // Cyan
  ];

  // Generate individual colored particles instead of just shadows
  useEffect(() => {
    setMounted(true);
    const newParticles: JSX.Element[] = [];
    
    // Generate 150 individual colored particles
    for (let i = 0; i < 150; i++) {
      const x = Math.random() * 100; // position as percentage of viewport
      const y = Math.random() * 100;
      const size = Math.random() * 3 + 1; // Random size between 1-4px
      const color = colors[Math.floor(Math.random() * colors.length)];
      const duration = Math.random() * 150 + 50; // Random duration
      const delay = Math.random() * 20; // Random delay for twinkling effect
      
      newParticles.push(
        <motion.div
          key={i}
          className="star-particle"
          style={{
            position: 'absolute',
            left: `${x}%`,
            top: `${y}%`,
            width: `${size}px`,
            height: `${size}px`,
            backgroundColor: color,
            borderRadius: '50%',
            boxShadow: `0 0 ${size * 1.5}px ${size/2}px ${color}`,
          }}
          animate={{
            opacity: [0.2, 1, 0.2],
            scale: [0.8, 1.2, 0.8],
          }}
          transition={{
            duration: duration / 10,
            repeat: Infinity,
            delay: delay,
            ease: "easeInOut",
          }}
        />
      );
    }
    
    setParticles(newParticles);
    
    // Also keep the original shadow-based particles with stronger colors
    particleGroups.forEach(group => {
      const mainShadow = generateParticleShadows(group.count);
      const afterShadow = generateParticleShadows(group.extraParticles || 0);
      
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
      
      shadowsRef.current[group.id] = styleElement.textContent;
    });
    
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

  // Create more visible shadow particles
  const generateParticleShadows = (count: number): string => {
    const actualCount = Math.min(count, MAX_SHADOWS_PER_GROUP);
    let shadows = '';
    
    for (let i = 0; i < actualCount; i++) {
      const x = Math.floor(Math.random() * SPACING);
      const y = Math.floor(Math.random() * SPACING);
      const color = colors[Math.floor(Math.random() * colors.length)];
      const size = Math.floor(Math.random() * 2) + 1; // Random glow size 1-3px
      
      if (i === 0) {
        shadows = `${x}px ${y}px ${size}px ${color}`;
      } else {
        shadows += `, ${x}px ${y}px ${size}px ${color}`;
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

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Individual colored star particles */}
      {particles}
      
      {/* Original animation with enhanced visibility */}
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
                filter: 'blur(0.8px)',  // Reduced blur for sharper colors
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
            
            <motion.div
              className={`particle ${group.id}-after`}
              style={{
                position: 'absolute',
                top: `${SPACING}px`,
                height: `${group.extraSize}px`,
                width: `${group.extraSize}px`,
                background: 'transparent',
                borderRadius: '50%',
                filter: 'blur(0.8px)',  // Reduced blur for sharper colors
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