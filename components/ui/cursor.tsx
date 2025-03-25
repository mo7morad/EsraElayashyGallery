"use client";

import { useTheme } from "next-themes";
import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";

export const DotCursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(true); // Default to true to avoid flash
  const [isClicking, setIsClicking] = useState(false);
  const [isOverButton, setIsOverButton] = useState(false);
  const { theme } = useTheme();

  useEffect(() => {
    // Check if the device is touch-capable (mobile)
    const checkIfMobile = () => {
      setIsMobile(
        window.matchMedia('(hover: none) and (pointer: coarse)').matches || 
        'ontouchstart' in window
      );
    };

    checkIfMobile();
    window.addEventListener('resize', checkIfMobile);

    // Use requestAnimationFrame for smoother cursor movement
    let rafId: number | null = null;

    const updateCursorPosition = (e: MouseEvent) => {
      if (!cursorRef.current) return;
      
      // Use requestAnimationFrame for smooth animation
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
      
      rafId = requestAnimationFrame(() => {
        if (!cursorRef.current) return;
        
        // Apply transform directly for better performance
        cursorRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      });
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    // Track button hover
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      setIsOverButton(
        target.tagName.toLowerCase() === 'button' || 
        target.tagName.toLowerCase() === 'a' ||
        target.closest('button') !== null ||
        target.closest('a') !== null ||
        target.getAttribute('role') === 'button'
      );
    };

    // Only add mouse event listeners if not on mobile
    if (!isMobile) {
      window.addEventListener("mousemove", updateCursorPosition);
      window.addEventListener("mouseover", handleMouseOver);
      window.addEventListener("mousedown", handleMouseDown);
      window.addEventListener("mouseup", handleMouseUp);
    }

    return () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
      window.removeEventListener("mousemove", updateCursorPosition);
      window.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener('resize', checkIfMobile);
    };
  }, [isMobile]);

  // Don't render the cursor on mobile devices
  if (isMobile) return null;

  return (
    <div
      ref={cursorRef}
      className="pointer-events-none fixed left-0 top-0 z-[999] will-change-transform"
      style={{
        transform: 'translate(0px, 0px)',
        transition: 'transform 0.01s linear'
      }}
    >
      {/* Main cursor with simplified design for better performance */}
      <motion.div
        className={`rounded-full bg-white/80 ${
          theme === "dark" ? "bg-white/80" : "bg-black/80"
        }`}
        animate={{
          width: isOverButton ? "30px" : isClicking ? "12px" : "18px",
          height: isOverButton ? "30px" : isClicking ? "12px" : "18px",
          opacity: 0.7,
          x: "-50%",
          y: "-50%",
        }}
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 28,
          mass: 0.5
        }}
      />
      
      {/* Subtle glow effect */}
      <motion.div
        className="absolute rounded-full bg-white/30 blur-sm"
        style={{ 
          top: "50%", 
          left: "50%",
          transform: "translate(-50%, -50%)" 
        }}
        animate={{
          width: isOverButton ? "40px" : isClicking ? "24px" : "32px",
          height: isOverButton ? "40px" : isClicking ? "24px" : "32px",
          opacity: isClicking ? 0.5 : 0.3,
        }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 20,
        }}
      />
    </div>
  );
};