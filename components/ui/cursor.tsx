"use client";

import { useEffect, useState, useRef, memo, useMemo, useCallback } from "react";
import { motion } from "framer-motion";

interface CursorState {
  position: { x: number; y: number };
  isHovering: boolean;
  isClicking: boolean;
}

interface PixieDustParticle {
  id: string;
  x: number;
  y: number;
  size: number;
  opacity: number;
  color: string;
  velocity: { x: number; y: number };
  rotation: number;
  life: number;
  maxLife: number;
}

// Magical pixie dust trail component
const PixieDustTrail = memo(() => {
  const [particles, setParticles] = useState<PixieDustParticle[]>([]);
  const animationFrameRef = useRef<number | null>(null);
  const lastUpdateTime = useRef<number>(Date.now());
  
  // Add new particles to the trail
  const addParticles = useCallback((x: number, y: number, amount: number = 3, speed: number = 1, isClick: boolean = false) => {
    const newParticles: PixieDustParticle[] = [];
    
    // Generate colors based on state
    const baseColors = isClick 
      ? ["#FF80BF", "#FFB3D9", "#FF6EB4", "#FFD1E6"]  // Click colors - vibrant pinks
      : ["#C084FC", "#D8B4FE", "#A855F7", "#E9D5FF"]; // Default colors - elegant purples
    
    for (let i = 0; i < amount; i++) {
      // Create variation in particle position
      const angle = Math.random() * Math.PI * 2;
      const distance = Math.random() * 5 * speed;
      
      // Get random color from our palette
      const color = baseColors[Math.floor(Math.random() * baseColors.length)];
      
      // Calculate particle properties with slight randomness
      const size = (Math.random() * 4 + 2) * (isClick ? 1.5 : 1); 
      const life = Math.random() * 1000 + 1000;
      const speedFactor = speed * (0.5 + Math.random() * 0.5);
      
      newParticles.push({
        id: `particle-${Date.now()}-${i}-${Math.random()}`,
        x: x + Math.cos(angle) * distance,
        y: y + Math.sin(angle) * distance,
        size,
        opacity: 0.7 + Math.random() * 0.3,
        color,
        velocity: {
          x: (Math.random() - 0.5) * speedFactor,
          y: (Math.random() - 0.7) * speedFactor - 0.2, // Slight upward bias
        },
        rotation: Math.random() * 360,
        life,
        maxLife: life,
      });
    }
    
    setParticles(prev => [...newParticles, ...prev.slice(0, 70)]); // Keep max 70 particles for performance
  }, []);
  
  // Update particle positions and properties based on their velocities and life
  const updateParticles = useCallback(() => {
    const now = Date.now();
    const deltaTime = now - lastUpdateTime.current;
    lastUpdateTime.current = now;
    
    setParticles(prevParticles => {
      if (prevParticles.length === 0) return prevParticles;
      
      return prevParticles
        .map(particle => {
          // Calculate new position based on velocity and time
          const newX = particle.x + particle.velocity.x * deltaTime * 0.05;
          const newY = particle.y + particle.velocity.y * deltaTime * 0.05;
          
          // Slow down over time
          const slowdownFactor = 0.98;
          
          // Reduce life and gradually change properties as life reduces
          const newLife = particle.life - deltaTime;
          const lifeRatio = newLife / particle.maxLife;
          
          return {
            ...particle,
            x: newX,
            y: newY,
            life: newLife,
            opacity: particle.opacity * (lifeRatio * 0.99),
            size: particle.size * (0.99 + lifeRatio * 0.01),
            velocity: {
              x: particle.velocity.x * slowdownFactor,
              y: particle.velocity.y * slowdownFactor,
            },
            rotation: particle.rotation + deltaTime * 0.02,
          };
        })
        .filter(particle => particle.life > 0 && particle.opacity > 0.01);
    });
  }, []);
  
  // Animation loop for particles
  useEffect(() => {
    const animate = () => {
      updateParticles();
      animationFrameRef.current = requestAnimationFrame(animate);
    };
    
    animationFrameRef.current = requestAnimationFrame(animate);
    
    // Register update method to global for parent component access
    if (typeof window !== 'undefined') {
      window.__addPixieDustParticles = addParticles;
    }
    
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      
      if (typeof window !== 'undefined' && window.__addPixieDustParticles) {
        window.__addPixieDustParticles = undefined;
      }
    };
  }, [updateParticles, addParticles]);

  return (
    <div className="pixie-dust-container">
      {particles.map(particle => (
        <div
          key={particle.id}
          className="pixie-dust-particle"
          style={{
            left: `${particle.x}px`,
            top: `${particle.y}px`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            opacity: particle.opacity,
            backgroundColor: particle.color,
            transform: `rotate(${particle.rotation}deg) scale(${particle.life / particle.maxLife * 0.5 + 0.5})`,
          }}
        />
      ))}
    </div>
  );
});

PixieDustTrail.displayName = 'PixieDustTrail';

// Define window interface extension for TypeScript
declare global {
  interface Window {
    __addPixieDustParticles?: (x: number, y: number, amount?: number, speed?: number, isClick?: boolean) => void;
  }
}

// Enhanced butterfly SVG component with gallery-inspired colors
const ButterflySvg = memo(({ 
  isHovering, 
  isClicking 
}: { 
  isHovering: boolean; 
  isClicking: boolean;
}) => {
  const flapSpeed = isHovering ? "0.5s" : isClicking ? "0.3s" : "1s";
  
  // Dynamic colors based on state - more gallery-themed
  const colors = isHovering 
    ? ["#FFABE1", "#FA26A0", "#F7ACCF"]  // Hovering colors - artistic pinks
    : ["#C084FC", "#A855F7", "#E9D5FF"]; // Default colors - elegant purples
  
  // Make gradient IDs unique
  const instanceId = useMemo(() => Math.random().toString(36).substring(2, 9), []);
  const leftWingGradientId = `bflyLeftWingGradient-${instanceId}`;
  const rightWingGradientId = `bflyRightWingGradient-${instanceId}`;
  const bodyGradientId = `bflyBodyGradient-${instanceId}`;
  
  return (
    <svg
      width="40"
      height="40"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`butterfly-svg ${isHovering ? "hovering" : ""} ${isClicking ? "clicking" : ""}`}
    >
      {/* Left wing animation */}
      <motion.path
        d="M42,50 C30,20 5,10 2,35 C-1,60 30,60 42,50 Z"
        fill={`url(#${leftWingGradientId})`}
        stroke="#ffffff"
        strokeWidth="1"
        initial={{ rotate: -10 }}
        animate={{ 
          rotate: isClicking ? [-10, -30, -10] : [-10, -30, -10], 
          scale: isClicking ? [1, 0.9, 1] : [1, 1.05, 1] 
        }}
        transition={{
          duration: flapSpeed === "0.3s" ? 0.3 : flapSpeed === "0.5s" ? 0.5 : 1,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut"
        }}
        style={{ originX: 0.95, originY: 0.5 }}
      />
      
      {/* Right wing animation */}
      <motion.path
        d="M58,50 C70,20 95,10 98,35 C101,60 70,60 58,50 Z"
        fill={`url(#${rightWingGradientId})`}
        stroke="#ffffff"
        strokeWidth="1"
        initial={{ rotate: 10 }}
        animate={{ 
          rotate: isClicking ? [10, 30, 10] : [10, 30, 10], 
          scale: isClicking ? [1, 0.9, 1] : [1, 1.05, 1] 
        }}
        transition={{
          duration: flapSpeed === "0.3s" ? 0.3 : flapSpeed === "0.5s" ? 0.5 : 1,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut"
        }}
        style={{ originX: 0.05, originY: 0.5 }}
      />
      
      {/* Butterfly body */}
      <motion.path
        d="M48,30 C49,30 51,30 52,30 C53,40 53,50 53,60 C51,65 49,65 47,60 C47,50 47,40 48,30 Z"
        fill={`url(#${bodyGradientId})`}
        stroke="#ffffff"
        strokeWidth="0.5"
      />
      
      {/* Antennae */}
      <motion.path
        d="M48,30 Q45,20 43,15"
        stroke="#D9D9D9"
        strokeWidth="1"
        fill="none"
      />
      <motion.path
        d="M52,30 Q55,20 57,15"
        stroke="#D9D9D9"
        strokeWidth="1"
        fill="none"
      />
      <circle cx="43" cy="15" r="1.5" fill="#FFD4E9" />
      <circle cx="57" cy="15" r="1.5" fill="#FFD4E9" />
      
      {/* Wing patterns */}
      <circle cx="25" cy="30" r="2" fill="#ffffff" fillOpacity="0.8" />
      <circle cx="15" cy="40" r="1.5" fill="#ffffff" fillOpacity="0.9" />
      <circle cx="35" cy="25" r="1" fill="#ffffff" fillOpacity="0.7" />
      
      <circle cx="75" cy="30" r="2" fill="#ffffff" fillOpacity="0.8" />
      <circle cx="85" cy="40" r="1.5" fill="#ffffff" fillOpacity="0.9" />
      <circle cx="65" cy="25" r="1" fill="#ffffff" fillOpacity="0.7" />
      
      <path
        d="M30,35 Q35,45 30,55"
        stroke="#ffffff"
        strokeWidth="0.5"
        strokeOpacity="0.5"
        fill="none"
      />
      
      <path
        d="M70,35 Q65,45 70,55"
        stroke="#ffffff"
        strokeWidth="0.5"
        strokeOpacity="0.5"
        fill="none"
      />
      
      {/* Gradient definitions */}
      <defs>
        <radialGradient id={leftWingGradientId} cx="0.5" cy="0.5" r="0.5" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={colors[0]} />
          <stop offset="70%" stopColor={colors[1]} />
          <stop offset="100%" stopColor={colors[2]} />
        </radialGradient>
        <radialGradient id={rightWingGradientId} cx="0.5" cy="0.5" r="0.5" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={colors[0]} />
          <stop offset="70%" stopColor={colors[1]} />
          <stop offset="100%" stopColor={colors[2]} />
        </radialGradient>
        <linearGradient id={bodyGradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6A0572" />
          <stop offset="100%" stopColor="#AB83A1" />
        </linearGradient>
      </defs>
    </svg>
  );
});

ButterflySvg.displayName = 'ButterflySvg';

// Sparkle animation component
const SparkleEffect = ({ sparkleKey }: { sparkleKey: number }) => {
  return (
    <div className="butterfly-sparkle-burst" key={`sparkle-${sparkleKey}`}>
      {[...Array(12)].map((_, i) => (
        <motion.div 
          key={`spark-${i}`} 
          className="butterfly-spark"
          initial={{ 
            rotate: i * 30,
            scale: 0,
            opacity: 1
          }}
          animate={{ 
            y: -15,
            scale: 1.5,
            opacity: 0
          }}
          transition={{
            duration: 0.8,
            ease: "easeOut"
          }}
        />
      ))}
    </div>
  );
};

// Main butterfly cursor component
export const ButterflyFeministCursor = () => {
  // Combine related state into a single object for better performance
  const [cursorState, setCursorState] = useState<CursorState>({
    position: { x: -100, y: -100 },
    isHovering: false,
    isClicking: false
  });
  
  const [isMobile, setIsMobile] = useState(true);
  const [isVisible, setIsVisible] = useState(false);
  const [sparkleCount, setSparkleCount] = useState(0);
  
  // Refs for performance optimization
  const lastPositionRef = useRef({ x: -100, y: -100 });
  const positionHistoryRef = useRef<Array<{x: number, y: number}>>([]);
  const rafIdRef = useRef<number | null>(null);
  const lastAddedParticleTime = useRef<number>(0);
  const mouseSpeedRef = useRef<number>(0);
  
  // Track pointer movement and generate trail particles based on movement
  const updateCursorPosition = useCallback((e: MouseEvent) => {
    if (rafIdRef.current !== null) {
      cancelAnimationFrame(rafIdRef.current);
    }
    
    const newPosition = { x: e.clientX, y: e.clientY };
    const moveDistance = Math.hypot(
      newPosition.x - lastPositionRef.current.x,
      newPosition.y - lastPositionRef.current.y
    );
    
    // Calculate speed for trail intensity
    mouseSpeedRef.current = moveDistance;
    
    // Store position for history-based trail generation
    positionHistoryRef.current = [
      newPosition,
      ...positionHistoryRef.current.slice(0, 5)
    ];
    
    // Add pixie dust particles when there's movement
    const now = Date.now();
    const timeSinceLastParticle = now - lastAddedParticleTime.current;
    
    // Throttle particle generation based on speed and time
    if (moveDistance > 3 && timeSinceLastParticle > 20) {
      if (window.__addPixieDustParticles) {
        // Calculate particle amount based on speed
        const particleAmount = Math.min(Math.floor(moveDistance / 5) + 1, 5);
        
        // Generate particles at current position
        window.__addPixieDustParticles(
          newPosition.x, 
          newPosition.y, 
          particleAmount,
          moveDistance / 20,
          cursorState.isClicking
        );
        
        // Occasionally add particles along the movement path for smoother trails
        if (moveDistance > 20 && positionHistoryRef.current.length >= 2) {
          const midPoint = {
            x: (positionHistoryRef.current[0].x + positionHistoryRef.current[1].x) / 2,
            y: (positionHistoryRef.current[0].y + positionHistoryRef.current[1].y) / 2
          };
          window.__addPixieDustParticles(
            midPoint.x,
            midPoint.y,
            Math.max(1, particleAmount - 1),
            moveDistance / 25, 
            false
          );
        }
        
        lastAddedParticleTime.current = now;
      }
    }
    
    lastPositionRef.current = newPosition;
    
    // Update cursor position state
    rafIdRef.current = requestAnimationFrame(() => {
      setCursorState(prev => ({
        ...prev,
        position: newPosition
      }));
    });
    
    // Occasional sparkles for added visual interest
    if (Math.random() < 0.01) {
      setSparkleCount(prev => prev + 1);
    }
  }, [cursorState.isClicking]);

  // Initialize and cleanup
  useEffect(() => {
    // Check if we're in a browser environment
    if (typeof window === 'undefined') return;
    
    // Check if device is mobile
    const isMobileDevice = window.matchMedia('(hover: none) and (pointer: coarse)').matches || 
                          'ontouchstart' in window;
    setIsMobile(isMobileDevice);
    
    if (isMobileDevice) return;

    // Short delay to prevent initial position flash
    const timer = setTimeout(() => setIsVisible(true), 100);

    // Event handlers
    const handleElementHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;
      
      const isHovering = target.tagName.toLowerCase() === 'button' || 
        target.tagName.toLowerCase() === 'a' ||
        target.closest('button') !== null ||
        target.closest('a') !== null ||
        target.getAttribute('role') === 'button' ||
        window.getComputedStyle(target).cursor === 'pointer';
      
      setCursorState(prev => ({
        ...prev,
        isHovering
      }));
    };

    const handleMouseDown = () => {
      setCursorState(prev => ({ ...prev, isClicking: true }));
      setSparkleCount(prev => prev + 1);
      
      // Add a burst of particles on click
      if (window.__addPixieDustParticles && lastPositionRef.current.x > 0) {
        window.__addPixieDustParticles(
          lastPositionRef.current.x,
          lastPositionRef.current.y,
          12, // More particles for click
          2,  // Faster speed
          true // Is a click
        );
      }
    };
    
    const handleMouseUp = () => {
      setCursorState(prev => ({ ...prev, isClicking: false }));
    };

    // Add event listeners
    document.addEventListener("mousemove", updateCursorPosition, { passive: true });
    document.addEventListener("mouseover", handleElementHover);
    document.addEventListener("mousedown", handleMouseDown);
    document.addEventListener("mouseup", handleMouseUp);

    // Cleanup function
    return () => {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
      }
      clearTimeout(timer);
      document.removeEventListener("mousemove", updateCursorPosition);
      document.removeEventListener("mouseover", handleElementHover);
      document.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [updateCursorPosition]);

  // Don't render on mobile or before positioning or if running on server
  if (typeof window === 'undefined' || isMobile || !isVisible) return null;

  const { position, isHovering, isClicking } = cursorState;

  return (
    <>
      {/* New pixie dust trail */}
      <PixieDustTrail />
    
      {/* Main cursor */}
      <motion.div 
        className="fixed pointer-events-none z-[999]"
        style={{ 
          left: position.x,
          top: position.y,
          x: "-50%",
          y: "-50%",
          willChange: "transform"
        }}
        animate={{
          scale: isClicking ? 0.85 : isHovering ? 1.15 : 1
        }}
        transition={{
          duration: 0.15,
          ease: "easeOut"
        }}
      >
        {/* Enhanced SVG butterfly cursor */}
        <div className="butterfly-svg-container">
          <ButterflySvg 
            isHovering={isHovering} 
            isClicking={isClicking}
          />
          
          {/* Sparkles on click */}
          {sparkleCount > 0 && <SparkleEffect sparkleKey={sparkleCount} />}
        </div>
      </motion.div>
    </>
  );
};

// Add alias export for DotCursor to fix the import error in layout.tsx
export const DotCursor = ButterflyFeministCursor;

export default ButterflyFeministCursor;
