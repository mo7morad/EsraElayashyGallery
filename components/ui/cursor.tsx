"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export const DotCursor = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isMobile, setIsMobile] = useState(true);
  const [isVisible, setIsVisible] = useState(false);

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
      
      rafId = requestAnimationFrame(() => {
        setPosition({ x: e.clientX, y: e.clientY });
      });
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

    const handleMouseDown = () => setIsClicking(true);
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
    <motion.div 
      className="fixed pointer-events-none z-[999]"
      style={{ 
        left: position.x,
        top: position.y,
        x: "-50%",
        y: "-50%"
      }}
      animate={{
        scale: isClicking ? 0.7 : isHovering ? 1.2 : 1
      }}
      transition={{
        duration: 0.15,
        ease: "easeOut"
      }}
    >
      {/* Simple dot cursor with ring */}
      <div className="relative">
        <div className={`cursor-dot ${isHovering ? "cursor-hover" : ""}`}></div>
        <div className={`cursor-ring ${isHovering ? "cursor-hover" : ""}`}></div>
      </div>
    </motion.div>
  );
};