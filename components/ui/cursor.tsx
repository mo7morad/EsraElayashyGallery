"use client";

import { useEffect, useState, useRef, memo, useMemo, useCallback } from "react";
import { motion } from "framer-motion";

interface CursorState {
  position: { x: number; y: number };
  isHovering: boolean;
  isClicking: boolean;
}

// Define window interface extension for TypeScript
declare global {
  interface Window {
    __updateRibbonTrail?: (points: Array<{x: number, y: number}>) => void;
  }
}

// Improved ribbon trail component with persistent rendering
const RibbonTrail = memo(() => {
  const [pathPoints, setPathPoints] = useState<string>("");
  const pointsRef = useRef<Array<{x: number, y: number}>>([]);
  const animationFrameRef = useRef<number | null>(null);
  const isGeneratingPath = useRef(false);
  
  // Generate a path that persists even if not updated frequently
  const generatePath = useCallback((points: Array<{x: number, y: number}>) => {
    if (!points || points.length < 2) {
      return;
    }
    
    // Store points for persistent animation
    pointsRef.current = points;
    
    try {
      // Create a smooth curve with better bezier calculations
      let path = `M ${points[0].x} ${points[0].y}`;
      
      // Use simpler path generation to avoid complex bezier calculations
      for (let i = 0; i < points.length - 1; i++) {
        const current = points[i];
        const next = points[i + 1];
        
        // Simple quadratic bezier for better performance and fewer errors
        const cpx = (current.x + next.x) / 2;
        const cpy = (current.y + next.y) / 2;
        path += ` Q ${cpx} ${cpy}, ${next.x} ${next.y}`;
      }
      
      setPathPoints(path);
    } catch (error) {
      console.error("Error creating ribbon path:", error);
      
      // Simple fallback path
      if (points.length >= 2) {
        const simplePath = points.map((p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`)).join(' ');
        setPathPoints(simplePath);
      }
    }
  }, []);
  
  // Start a continuous animation loop to keep the trail moving even when not updated
  const startAnimationLoop = useCallback(() => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
    
    // This keeps the trail animated even when mouse stops moving
    const animate = () => {
      // Only manipulate points if we have some and aren't actively generating a path
      if (pointsRef.current.length > 1 && !isGeneratingPath.current) {
        // Slowly fade the trail by moving points closer together
        const fadePoints = [...pointsRef.current];
        
        // Move points slightly to create fade effect
        for (let i = 1; i < fadePoints.length; i++) {
          fadePoints[i].x += (fadePoints[0].x - fadePoints[i].x) * 0.03;
          fadePoints[i].y += (fadePoints[0].y - fadePoints[i].y) * 0.03;
        }
        
        generatePath(fadePoints);
      }
      
      animationFrameRef.current = requestAnimationFrame(animate);
    };
    
    animationFrameRef.current = requestAnimationFrame(animate);
  }, [generatePath]);
  
  // Expose the update method with continuous animation
  const updateTrail = useCallback((points: Array<{x: number, y: number}>) => {
    if (!points || points.length < 2) return;
    
    isGeneratingPath.current = true;
    generatePath([...points]); // Use a copy to avoid mutation issues
    isGeneratingPath.current = false;
  }, [generatePath]);
  
  // Register the update method and start animation loop
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.__updateRibbonTrail = updateTrail;
      startAnimationLoop();
    }
    
    return () => {
      if (typeof window !== 'undefined' && window.__updateRibbonTrail) {
        window.__updateRibbonTrail = undefined;
      }
      
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [updateTrail, startAnimationLoop]);
  
  // Don't render if no path
  if (!pathPoints) return null;
  
  return (
    <svg
      className="ribbon-trail-container"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 998,
        overflow: 'visible'
      }}
    >
      <defs>
        <linearGradient id="ribbonGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="rgba(255, 120, 169, 0.8)" />
          <stop offset="50%" stopColor="rgba(216, 180, 254, 0.6)" />
          <stop offset="100%" stopColor="rgba(173, 216, 230, 0.3)" />
        </linearGradient>
      </defs>
      <path
        d={pathPoints}
        className="ribbon-trail"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ pointerEvents: 'none' }}
      />
    </svg>
  );
});

RibbonTrail.displayName = 'RibbonTrail';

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
  const trailPointsRef = useRef<Array<{x: number, y: number}>>([]);
  const rafIdRef = useRef<number | null>(null);
  const updateTrailTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastUpdateTimeRef = useRef<number>(0);
  const trailFailsafeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastMovementTimeRef = useRef<number>(Date.now());
  
  // Reset the trail if no movement detected for a while
  const setupTrailFailsafe = useCallback(() => {
    // Clear any existing timeout
    if (trailFailsafeTimerRef.current) {
      clearTimeout(trailFailsafeTimerRef.current);
    }
    
    // Set up failsafe to reset the trail if no movement detected
    trailFailsafeTimerRef.current = setTimeout(() => {
      const timeSinceLastMovement = Date.now() - lastMovementTimeRef.current;
      
      // If no movement for 2 seconds, reset trail to ensure it doesn't get stuck
      if (timeSinceLastMovement > 2000) {
        // Reset the trail points
        trailPointsRef.current = [];
        
        if (window.__updateRibbonTrail) {
          // Force an update with cursor position to restart the trail
          if (cursorState.position.x > 0 && cursorState.position.y > 0) {
            const pos = cursorState.position;
            const simpleTrail = [
              { x: pos.x, y: pos.y },
              { x: pos.x + 1, y: pos.y + 1 }
            ];
            window.__updateRibbonTrail(simpleTrail);
          }
        }
      }
      
      // Continue checking
      setupTrailFailsafe();
    }, 2000);
  }, [cursorState.position]);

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

  // Update cursor position with optimized ribbon trail
  const updateCursorPosition = useCallback((e: MouseEvent) => {
    if (rafIdRef.current !== null) {
      cancelAnimationFrame(rafIdRef.current);
    }
    
    const newPosition = { x: e.clientX, y: e.clientY };
    const moveDistance = Math.hypot(
      newPosition.x - lastPositionRef.current.x,
      newPosition.y - lastPositionRef.current.y
    );
    
    // Update last movement time for failsafe
    lastMovementTimeRef.current = Date.now();
    
    // Add trail points when there's significant movement
    if (moveDistance > 2) {  // Reduced threshold for more frequent points
      // Update position and add to trail
      lastPositionRef.current = newPosition;
      
      // Keep a reasonable number of points for performance and visual quality
      if (trailPointsRef.current.length > 15) {
        trailPointsRef.current = trailPointsRef.current.slice(0, 15);
      }
      
      // Add new position to the beginning of the array
      trailPointsRef.current = [
        newPosition,
        ...trailPointsRef.current
      ];
      
      // Update trail immediately for responsive feeling
      if (window.__updateRibbonTrail && trailPointsRef.current.length > 1) {
        // Clear any pending timeout to avoid race conditions
        if (updateTrailTimeoutRef.current) {
          clearTimeout(updateTrailTimeoutRef.current);
        }
        
        // Use timeout to batch updates for performance
        updateTrailTimeoutRef.current = setTimeout(() => {
          if (window.__updateRibbonTrail) {
            // Clone the points to avoid mutation issues
            const pointsToSend = [...trailPointsRef.current];
            window.__updateRibbonTrail(pointsToSend);
            lastUpdateTimeRef.current = performance.now();
          }
          updateTrailTimeoutRef.current = null;
        }, 0);
      }
    }
    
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
  }, []);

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

    // Set up failsafe timer
    setupTrailFailsafe();

    // Event handlers
    const handleElementHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;
      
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
      if (updateTrailTimeoutRef.current) {
        clearTimeout(updateTrailTimeoutRef.current);
      }
      if (trailFailsafeTimerRef.current) {
        clearTimeout(trailFailsafeTimerRef.current);
      }
      clearTimeout(timer);
      document.removeEventListener("mousemove", updateCursorPosition);
      document.removeEventListener("mouseover", handleElementHover);
      document.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [updateCursorPosition, isHoverableElement, setupTrailFailsafe]);

  // Don't render on mobile or before positioning or if running on server
  if (typeof window === 'undefined' || isMobile || !isVisible) return null;

  const { position, isHovering, isClicking } = cursorState;

  return (
    <>
      {/* New ribbon trail */}
      <RibbonTrail />
    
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
