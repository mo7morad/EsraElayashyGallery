"use client";

import { useEffect, useState, useRef, useCallback, memo, useMemo } from "react";
import { motion } from "framer-motion";

interface CursorState {
  position: { x: number; y: number };
  isHovering: boolean;
  isClicking: boolean;
}

// Trail particle memo component for better performance
const TrailParticle = memo(({ x, y, opacity }: { x: number; y: number; opacity: number }) => (
  <motion.div
    className="fixed pointer-events-none z-[998]"
    style={{
      left: x,
      top: y,
      opacity,
      x: "-50%",
      y: "-50%",
      willChange: "transform, opacity"
    }}
  >
    <div className="butterfly-trail" />
  </motion.div>
));

TrailParticle.displayName = 'TrailParticle';

// Enhanced butterfly SVG component with gallery-inspired colors
const ButterflySvg = memo(({ 
  isHovering, 
  isClicking, 
  instanceId 
}: { 
  isHovering: boolean; 
  isClicking: boolean;
  instanceId: string;
}) => {
  const flapSpeed = isHovering ? "0.5s" : isClicking ? "0.3s" : "1s";
  
  // Dynamic colors based on state - more gallery-themed
  const colors = isHovering 
    ? ["#FFABE1", "#FA26A0", "#F7ACCF"]  // Hovering colors - artistic pinks
    : ["#C084FC", "#A855F7", "#E9D5FF"]; // Default colors - elegant purples
  
  // Make gradient IDs unique per component instance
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
      
      {/* Butterfly body with gallery-inspired gradient */}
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
      
      {/* Wing patterns - gallery-inspired dots and details */}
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
      
      {/* Gradient definitions - unique IDs to prevent conflicts */}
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

// Sparkle animation component with enhanced gallery-inspired sparkles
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
  // Generate a unique ID for this component instance
  const instanceId = useMemo(() => Math.random().toString(36).substring(2, 9), []);
  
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
  const trailParticlesRef = useRef<Array<{x: number, y: number, opacity: number}>>([]);
  const rafIdRef = useRef<number | null>(null);

  // Detect pointer hover elements
  const isHoverableElement = useCallback((target: HTMLElement): boolean => {
    if (!target) return false;
    
    return target.tagName.toLowerCase() === 'button' || 
      target.tagName.toLowerCase() === 'a' ||
      target.closest('button') !== null ||
      target.closest('a') !== null ||
      target.getAttribute('role') === 'button' ||
      window.getComputedStyle(target).cursor === 'pointer';
  }, []);

  // Update cursor position with optimization
  const updateCursorPosition = useCallback((e: MouseEvent) => {
    if (rafIdRef.current !== null) {
      cancelAnimationFrame(rafIdRef.current);
    }
    
    const newPosition = { x: e.clientX, y: e.clientY };
    const moveDistance = Math.hypot(
      newPosition.x - lastPositionRef.current.x,
      newPosition.y - lastPositionRef.current.y
    );
    
    // Only add trail particles when significant movement
    if (moveDistance > 5) {
      const newTrail = {
        x: lastPositionRef.current.x,
        y: lastPositionRef.current.y,
        opacity: 0.7,
      };
      
      trailParticlesRef.current = [
        newTrail,
        ...trailParticlesRef.current.slice(0, 5) // Keep only 6 trail particles
      ];
      
      lastPositionRef.current = newPosition;
    }
    
    // Throttle state updates with requestAnimationFrame
    rafIdRef.current = requestAnimationFrame(() => {
      setCursorState(prev => ({
        ...prev,
        position: newPosition
      }));
      
      // Fade out trail particles
      trailParticlesRef.current = trailParticlesRef.current
        .map(p => ({
          ...p,
          opacity: p.opacity * 0.85
        }))
        .filter(p => p.opacity > 0.05);
    });
    
    // Occasional sparkles for performance
    if (Math.random() < 0.008) {  // Slightly increased chance for more magical effect
      setSparkleCount(prev => prev + 1);
    }
  }, []);

  // Initialize and cleanup
  useEffect(() => {
    try {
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
        try {
          const target = e.target as HTMLElement;
          if (!target) return;
          
          setCursorState(prev => ({
            ...prev,
            isHovering: isHoverableElement(target)
          }));
        } catch (err) {
          console.error('Error in hover handler:', err);
        }
      };

      const handleMouseDown = () => {
        setCursorState(prev => ({ ...prev, isClicking: true }));
        setSparkleCount(prev => prev + 1);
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
    } catch (err) {
      console.error('Error in cursor effect setup:', err);
      return () => {};
    }
  }, [updateCursorPosition, isHoverableElement]);

  // Don't render on mobile or before positioning or if running on server
  if (typeof window === 'undefined' || isMobile || !isVisible) return null;

  const { position, isHovering, isClicking } = cursorState;

  return (
    <>
      {/* Trail particles - memoized for performance */}
      {trailParticlesRef.current.map((particle, i) => (
        <TrailParticle 
          key={`trail-${i}-${particle.x.toFixed(1)}-${particle.y.toFixed(1)}`}
          x={particle.x}
          y={particle.y}
          opacity={particle.opacity}
        />
      ))}
    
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
            instanceId={instanceId}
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
