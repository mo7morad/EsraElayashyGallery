"use client";

import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";

export const DotCursor = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isMobile, setIsMobile] = useState(true);
  const [isVisible, setIsVisible] = useState(false);
  const [sparkleCount, setSparkleCount] = useState(0);
  const lastPositionRef = useRef({ x: -100, y: -100 });
  const trailParticlesRef = useRef<Array<{x: number, y: number, opacity: number}>>([]);

  useEffect(() => {
    // Check if device is mobile
    const checkIfMobile = () => {
      return window.matchMedia('(hover: none) and (pointer: coarse)').matches || 
             'ontouchstart' in window;
    };
    
    const isMobileDevice = checkIfMobile();
    setIsMobile(isMobileDevice);
    
    if (isMobileDevice) return;

    // Short delay to prevent initial position flash
    const timer = setTimeout(() => setIsVisible(true), 100);

    // Use requestAnimationFrame for smoother cursor movement
    let rafId: number | null = null;

    const handleMouseMove = (e: MouseEvent) => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
      
      const newPosition = { x: e.clientX, y: e.clientY };
      
      // Update trail particles
      const moveDistance = Math.hypot(
        newPosition.x - lastPositionRef.current.x,
        newPosition.y - lastPositionRef.current.y
      );
      
      // Only add trail particles when the mouse moves enough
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
      
      rafId = requestAnimationFrame(() => {
        setPosition(newPosition);
        
        // Fade out trail particles
        trailParticlesRef.current = trailParticlesRef.current.map(p => ({
          ...p,
          opacity: p.opacity * 0.85
        })).filter(p => p.opacity > 0.05);
      });
      
      // Occasional sparkles
      if (Math.random() < 0.02) {
        setSparkleCount(prev => prev + 1);
      }
    };

    const handleElementHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      setIsHovering(
        target.tagName.toLowerCase() === 'button' || 
        target.tagName.toLowerCase() === 'a' ||
        target.closest('button') !== null ||
        target.closest('a') !== null ||
        target.getAttribute('role') === 'button' ||
        window.getComputedStyle(target).cursor === 'pointer'
      );
    };

    const handleMouseDown = () => {
      setIsClicking(true);
      setSparkleCount(prev => prev + 1);  // Create sparkle on click
    };
    
    const handleMouseUp = () => setIsClicking(false);

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseover", handleElementHover);
    document.addEventListener("mousedown", handleMouseDown);
    document.addEventListener("mouseup", handleMouseUp);

    return () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
      clearTimeout(timer);
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseover", handleElementHover);
      document.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, []);

  // Don't render on mobile or before positioning
  if (isMobile || !isVisible) return null;

  return (
    <>
      {/* Trail particles */}
      {trailParticlesRef.current.map((particle, i) => (
        <motion.div
          key={`trail-${i}-${particle.x}-${particle.y}`}
          className="fixed pointer-events-none z-[998]"
          style={{
            left: particle.x,
            top: particle.y,
            opacity: particle.opacity,
            x: "-50%",
            y: "-50%"
          }}
        >
          <div className="feminine-cursor-trail" />
        </motion.div>
      ))}
    
      {/* Main cursor */}
      <motion.div 
        className="fixed pointer-events-none z-[999]"
        style={{ 
          left: position.x,
          top: position.y,
          x: "-50%",
          y: "-50%"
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
          
          {/* Occasional sparkles */}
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