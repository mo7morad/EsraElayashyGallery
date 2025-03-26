"use client";

import { useEffect, useState, useRef, useCallback, memo } from "react";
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
    <div className="feminine-cursor-trail" />
  </motion.div>
));

TrailParticle.displayName = 'TrailParticle';

// Main cursor component
export const DotCursor = () => {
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
    if (Math.random() < 0.01) {
      setSparkleCount(prev => prev + 1);
    }
  }, []);

  // Initialize and cleanup
  useEffect(() => {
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
      setCursorState(prev => ({
        ...prev,
        isHovering: isHoverableElement(target)
      }));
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
  }, [updateCursorPosition, isHoverableElement]);

  // Don't render on mobile or before positioning
  if (isMobile || !isVisible) return null;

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
          scale: isClicking ? 0.85 : isHovering ? 1.1 : 1
        }}
        transition={{
          duration: 0.15,
          ease: "easeOut"
        }}
      >
        {/* Enhanced feminine cursor design */}
        <div className="feminine-cursor-container">
          <div className={`feminine-cursor-outer ${isHovering ? "hovering" : ""} ${isClicking ? "clicking" : ""}`}>
            {/* Secondary petals */}
            <div className="feminine-cursor-secondary-petals">
              {[...Array(4)].map((_, i) => (
                <div key={`secondary-${i}`} className="feminine-cursor-secondary-petal" style={{ 
                  transform: `rotate(${(i * 90) + 45}deg)` 
                }}></div>
              ))}
            </div>
            
            {/* Main petals */}
            <div className="feminine-cursor-petals">
              {[...Array(8)].map((_, i) => (
                <div key={`main-${i}`} className="feminine-cursor-petal" style={{ 
                  transform: `rotate(${i * 45}deg)` 
                }}></div>
              ))}
            </div>
          </div>
          
          {/* Inner part with enhanced styling */}
          <div className={`feminine-cursor-inner ${isHovering ? "hovering" : ""} ${isClicking ? "clicking" : ""}`}>
            <div className="feminine-cursor-glow"></div>
            <div className="feminine-cursor-sparkle"></div>
          </div>
          
          {/* Occasional sparkles - only render when needed */}
          {sparkleCount > 0 && (
            <div className="feminine-cursor-sparkle-burst" key={`sparkle-${sparkleCount}`}>
              {[...Array(8)].map((_, i) => (
                <div 
                  key={`spark-${i}`} 
                  className="feminine-cursor-spark"
                  style={{
                    transform: `rotate(${i * 45}deg) translateY(-15px)`
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </>
  );
};