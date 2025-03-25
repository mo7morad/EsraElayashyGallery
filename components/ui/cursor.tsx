"use client";

import { useEffect, useState } from "react";

export const DotCursor = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isPointer, setIsPointer] = useState(false);
  const [isMobile, setIsMobile] = useState(true);
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if device is mobile
    const isMobileDevice = window.matchMedia('(hover: none) and (pointer: coarse)').matches || 
                         'ontouchstart' in window;
    
    setIsMobile(isMobileDevice);
    
    if (isMobileDevice) return;

    // Show cursor after a brief delay to avoid initial position flash
    setTimeout(() => {
      setIsVisible(true);
    }, 100);

    // Track cursor position
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    // Check if element is interactive
    const checkIfInteractive = (el: HTMLElement | null): boolean => {
      if (!el) return false;
      
      const tagName = el.tagName.toLowerCase();
      const role = el.getAttribute('role');
      const cursorStyle = window.getComputedStyle(el).cursor;
      
      // Check for interactive elements
      if (
        tagName === 'button' || 
        tagName === 'a' || 
        tagName === 'input' ||
        tagName === 'select' ||
        tagName === 'textarea' ||
        role === 'button' ||
        el.hasAttribute('onclick') ||
        cursorStyle === 'pointer'
      ) {
        return true;
      }
      
      // Check parent elements (limited depth to avoid performance issues)
      if (el.parentElement && el !== document.body) {
        return checkIfInteractive(el.parentElement);
      }
      
      return false;
    };

    // Handle hover states
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const interactive = checkIfInteractive(target);
      setIsPointer(interactive);
    };

    // Track mouse clicks
    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseenter", handleMouseOver, true);
    document.addEventListener("mousedown", handleMouseDown);
    document.addEventListener("mouseup", handleMouseUp);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseenter", handleMouseOver, true);
      document.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, []);

  // Don't render on mobile or before positioning
  if (isMobile || !isVisible) return null;

  return (
    <div 
      className="fixed top-0 left-0 pointer-events-none z-[999]"
      style={{ 
        transform: `translate(${position.x}px, ${position.y}px)`,
        transition: "transform 0.1s ease-out"
      }}
    >
      {/* Main kitty cursor with very obvious hover state */}
      <div 
        className={`transition-all duration-300`}
        style={{ 
          transform: "translate(-50%, -50%)",
          filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.3))"
        }}
      >
        {/* Cute kitty paw cursor with obvious hover effect */}
        <svg 
          width={isPointer ? 50 : 40} 
          height={isPointer ? 50 : 40} 
          viewBox="0 0 40 40" 
          style={{
            transition: "all 0.3s ease",
            transform: `scale(${isClicking ? 0.85 : 1})`,
          }}
        >
          {/* Base paw shape */}
          <g transform="translate(20, 20)">
            {/* Glow effect for hover state */}
            {isPointer && (
              <circle 
                cx="0" 
                cy="0" 
                r="18" 
                fill="#ff69b4" 
                opacity="0.3"
                style={{
                  animation: "pulse 1.5s infinite ease-in-out"
                }}
              />
            )}
            
            {/* Main paw shape */}
            <path 
              d="M-10,-9 Q-15,-15 -12,-19 Q-9,-23 -5,-19 Q-4,-17 -5,-14 L-7,-9 M0,-12 Q0,-18 3,-20 Q6,-22 7,-17 Q7,-14 5,-10 L3,-7 M10,-9 Q15,-15 12,-19 Q9,-23 5,-19 Q4,-17 5,-14 L7,-9 M-7,5 Q-9,10 -7,13 Q-3,18 0,15 Q3,18 7,13 Q9,10 7,5 Q3,8 0,8 Q-3,8 -7,5"
              fill={isPointer ? "#ff8dc6" : "#ffc8e9"} 
              stroke={isPointer ? "#ff007f" : "#ff69b4"}
              strokeWidth="1.5"
            />
            
            {/* Toe beans */}
            <circle cx="-8" cy="-17" r="2" fill="#ff69b4" opacity="0.8" />
            <circle cx="0" cy="-18" r="2" fill="#ff69b4" opacity="0.8" />
            <circle cx="8" cy="-17" r="2" fill="#ff69b4" opacity="0.8" />
            
            {/* Center pad */}
            <circle cx="0" cy="5" r="5" fill="#ff69b4" opacity="0.7" />
            
            {/* Sparkles when hovering */}
            {isPointer && (
              <>
                <circle cx="-12" cy="-5" r="1" fill="white" opacity="0.8">
                  <animate attributeName="opacity" values="0.8;0.2;0.8" dur="1.5s" repeatCount="indefinite" />
                  <animate attributeName="r" values="1;1.5;1" dur="1.5s" repeatCount="indefinite" />
                </circle>
                <circle cx="12" cy="-5" r="1" fill="white" opacity="0.8">
                  <animate attributeName="opacity" values="0.2;0.8;0.2" dur="1.5s" repeatCount="indefinite" />
                  <animate attributeName="r" values="1.5;1;1.5" dur="1.5s" repeatCount="indefinite" />
                </circle>
              </>
            )}
          </g>
        </svg>
      </div>
    </div>
  );
};