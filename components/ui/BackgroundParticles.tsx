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
}

// Constants
const SPACING = 2560;
const ANIMATION_TIMES = {
  time1: 75,
  time2: 120,
  time3: 180,
  time4: 200
};

const MAX_SHADOWS_PER_GROUP = 500;

export function BackgroundParticles() {
  const [mounted, setMounted] = useState(false);
  const shadowsRef = useRef<Record<string, string>>({});

  const generateParticleShadows = (count: number, colors: string[]): string => {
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

  const particleGroups: ParticleGroup[] = [
    { id: 'particle-1', count: 450, size: 3, duration: ANIMATION_TIMES.time1, extraParticles: 400, extraSize: 3 },
    { id: 'particle-2', count: 350, size: 3, duration: ANIMATION_TIMES.time2, extraParticles: 300, extraSize: 4 },
    { id: 'particle-3', count: 400, size: 4, duration: ANIMATION_TIMES.time3, extraParticles: 500, extraSize: 4 },
    { id: 'particle-4', count: 450, size: 2, duration: ANIMATION_TIMES.time4, extraParticles: 350, extraSize: 2 }
  ];

  const starColors = ['#FFFFFF', '#DDEEFF', '#5CE1E6', '#00AFFF'];

  useEffect(() => {
    setMounted(true);

    particleGroups.forEach(group => {
      const mainShadow = generateParticleShadows(group.count, starColors);
      const afterShadow = generateParticleShadows(group.extraParticles || 0, starColors);

      const styleElement = document.createElement('style');
      styleElement.textContent = `
        .${group.id} {
          box-shadow: ${mainShadow};
          filter: blur(4px);
        }
        .${group.id}-after {
          box-shadow: ${afterShadow};
          filter: blur(4px);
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
