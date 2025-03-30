'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

// Constants - increased count for more immersive effect
const FIREFLY_COUNT = 25;

// Available color themes for the fireflies
const GLOW_COLORS = [
  { primary: '#E3F2FD', glow: '#42A5F5' }, // Soft blue
  { primary: '#F3E5F5', glow: '#AB47BC' }, // Elegant purple
  { primary: '#FFF8E1', glow: '#FFB300' }, // Warm amber
  { primary: '#E0F7FA', glow: '#00ACC1' }, // Teal accent
  { primary: '#E8F5E9', glow: '#66BB6A' }, // Subtle green
];

// Helper functions for random values
const randomBetween = (min: number, max: number) => Math.random() * (max - min) + min;
const randomSteps = () => Math.floor(Math.random() * 12) + 16;

interface FireflyProps {
  index: number;
}

interface Position {
  x: string;
  y: string;
  scale: number;
}

// Component for a single firefly
const Firefly = ({ index }: FireflyProps) => {
  // Select color theme based on index
  const colorTheme = GLOW_COLORS[index % GLOW_COLORS.length];
  
  // Use index to create variations between fireflies
  const baseRotationSpeed = 8 + (index % 5); 
  const rotationSpeed = randomBetween(baseRotationSpeed, baseRotationSpeed + 10);
  const flashDuration = randomBetween(5, 11) + (index * 0.3);
  const flashDelay = randomBetween(0.5, 8.5) - (index * 0.1) % 5;
  
  // Slow down the movement speed by increasing duration
  const moveDuration = randomBetween(250, 400) + (index * 10);
  
  // Vary firefly size slightly
  const baseSize = 0.4 + (index % 3) * 0.08; // Between 0.4vw and 0.56vw
  
  // Generate positions with completely random distribution across the screen
  const generatePositions = (): Position[] => {
    const positions: Position[] = [];
    const steps = randomSteps();
    
    for (let i = 0; i <= steps; i++) {
      // Use full random positions across the entire viewport
      positions.push({
        x: `${randomBetween(-90, 90)}vw`, // Use full viewport width
        y: `${randomBetween(-90, 90)}vh`, // Use full viewport height
        scale: randomBetween(0.3, 1.2)
      });
    }
    
    return positions;
  };

  const positions = generatePositions();
  
  // Initial position should also be random
  const initialX = `${randomBetween(-90, 90)}vw`;
  const initialY = `${randomBetween(-90, 90)}vh`;
  
  return (
    <motion.div
      className="firefly"
      style={{
        position: 'fixed',
        left: '50%',
        top: '50%',
        width: `${baseSize}vw`,
        height: `${baseSize}vw`,
        margin: `-${baseSize/2}vw 0 0 0`,
        pointerEvents: 'none',
        zIndex: 0,
      }}
      initial={{ x: initialX, y: initialY }}
      animate={{
        x: positions.map(pos => pos.x),
        y: positions.map(pos => pos.y),
        scale: positions.map(pos => pos.scale)
      }}
      transition={{
        duration: moveDuration,
        ease: "easeInOut",
        repeat: Infinity,
        repeatType: "mirror",
        times: positions.map((_, i) => i / (positions.length - 1))
      }}
    >
      {/* Shadow element */}
      <motion.div
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          borderRadius: '50%',
          background: 'black',
          opacity: 0.3,
          transformOrigin: '-10vw'
        }}
        animate={{ rotate: 360 }}
        transition={{
          duration: rotationSpeed,
          ease: "linear",
          repeat: Infinity,
        }}
      />
      
      {/* Glow element */}
      <motion.div
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          borderRadius: '50%',
          background: colorTheme.primary,
          transformOrigin: '-10vw'
        }}
        animate={{
          rotate: 360,
          opacity: [0, 0.8, 0],
          boxShadow: [
            `0 0 0vw 0vw ${colorTheme.glow}`,
            `0 0 2vw 0.5vw ${colorTheme.glow}`,
            `0 0 0vw 0vw ${colorTheme.glow}`
          ],
          scale: [0.8, 1, 0.8] // Subtle pulsing effect
        }}
        transition={{
          rotate: {
            duration: rotationSpeed,
            ease: "linear",
            repeat: Infinity,
          },
          opacity: {
            duration: flashDuration,
            ease: "easeInOut",
            repeat: Infinity,
            times: [0, 0.05, 1],
            delay: flashDelay
          },
          boxShadow: {
            duration: flashDuration,
            ease: "easeInOut", 
            repeat: Infinity,
            times: [0, 0.05, 1],
            delay: flashDelay
          },
          scale: {
            duration: flashDuration / 2,
            ease: "easeInOut",
            repeat: Infinity,
            repeatType: "reverse"
          }
        }}
      />
    </motion.div>
  );
};

export function BackgroundParticles() {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
    return () => {
      // Cleanup if needed
    };
  }, []);
  
  if (!mounted) return null;

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {Array.from({ length: FIREFLY_COUNT }).map((_, index) => (
        <Firefly key={`firefly-${index}`} index={index} />
      ))}
    </div>
  );
}