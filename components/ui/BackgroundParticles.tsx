'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

// Constants
const FIREFLY_COUNT = 15; // Number of fireflies to create

interface FireflyProps {
  index: number;
}

// Helper functions for random values
const randomBetween = (min: number, max: number) => Math.random() * (max - min) + min;
const randomSteps = () => Math.floor(Math.random() * 12) + 16;

interface Position {
  x: string;
  y: string;
  scale: number;
}

// Component for a single firefly
const Firefly = ({ index }: FireflyProps) => {
  // Use index to slightly vary each firefly's parameters
  const baseRotationSpeed = 8 + (index % 5); // 8-12 seconds
  const rotationSpeed = randomBetween(baseRotationSpeed, baseRotationSpeed + 10);
  const flashDuration = randomBetween(5, 11) + (index * 0.3);
  const flashDelay = randomBetween(0.5, 8.5) - (index * 0.1) % 5;
  const moveDuration = randomBetween(150, 250) + (index * 5);
  
  // Generate initial positions directly - no useState needed for this
  const generatePositions = (): Position[] => {
    const positions: Position[] = [];
    const steps = randomSteps();
    
    for (let i = 0; i <= steps; i++) {
      positions.push({
        x: `${randomBetween(-50, 50)}vw`,
        y: `${randomBetween(-50, 50)}vh`,
        scale: randomBetween(0.25, 1)
      });
    }
    
    return positions;
  };

  // Generate positions once when component mounts
  const positions = generatePositions();
  
  return (
    <motion.div
      className="firefly"
      style={{
        position: 'fixed',
        left: '50%',
        top: '50%',
        width: '0.4vw',
        height: '0.4vw',
        margin: '-0.2vw 0 0 9.8vw',
        pointerEvents: 'none',
      }}
      initial={{ x: "0vw", y: "0vh" }}
      animate={{
        x: positions.map(pos => pos.x),
        y: positions.map(pos => pos.y),
        scale: positions.map(pos => pos.scale)
      }}
      transition={{
        duration: moveDuration,
        ease: "linear",
        repeat: Infinity,
        repeatType: "mirror",
        times: positions.map((_, i) => i / (positions.length - 1))
      }}
    >
      {/* Before element - drift animation */}
      <motion.div
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          borderRadius: '50%',
          background: 'black',
          opacity: 0.4,
          transformOrigin: '-10vw'
        }}
        animate={{ rotate: 360 }}
        transition={{
          duration: rotationSpeed,
          ease: "linear",
          repeat: Infinity,
        }}
      />
      
      {/* After element - drift and flash animations */}
      <motion.div
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          borderRadius: '50%',
          background: 'white',
          transformOrigin: '-10vw'
        }}
        animate={{
          rotate: 360,
          opacity: [0, 1, 0],
          boxShadow: [
            '0 0 0vw 0vw #FFFF00',
            '0 0 2vw 0.4vw #FFFF00',
            '0 0 0vw 0vw #FFFF00'
          ]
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