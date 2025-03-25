"use client";

import { useEffect, useState } from "react";

export const DotCursor = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isPointer, setIsPointer] = useState(false);
  const [isMobile, setIsMobile] = useState(true); // Default to true to avoid flash
  const [isClicking, setIsClicking] = useState(false);

  useEffect(() => {
    // Set mobile to false immediately for desktop users to avoid cursor flickering
    const isMobileDevice = window.matchMedia('(hover: none) and (pointer: coarse)').matches || 
                         'ontouchstart' in window;
    
    setIsMobile(isMobileDevice);
    
    if (isMobileDevice) return;

    // Use RAF for smoother cursor movement
    let rafId: number | null = null;

    const handleMouseMove = (e: MouseEvent) => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
      
      rafId = requestAnimationFrame(() => {
        setPosition({ x: e.clientX, y: e.clientY });
      });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      setIsPointer(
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
    document.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mousedown", handleMouseDown);
    document.addEventListener("mouseup", handleMouseUp);

    return () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, []);

  if (isMobile) return null;

  return (
    <div 
      className="fixed top-0 left-0 pointer-events-none z-[999]"
      style={{ 
        transform: `translate(${position.x}px, ${position.y}px)`,
        willChange: 'transform'
      }}
    >
      <div 
        className={`custom-cursor-container ${isPointer ? "hover" : ""} ${isClicking ? "click" : ""}`}
        style={{ 
          transform: "translate(-50%, -50%)" 
        }}
      >
        {/* Cat Paw Cursor */}
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 30 35" 
          width={isPointer ? 45 : 40} 
          height={isPointer ? 45 : 40}
          className="drop-shadow-lg transition-all duration-200"
        >
          <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="1" dy="1" stdDeviation="2" floodOpacity="0.3" />
          </filter>
          {/* Cat paw shape */}
          <path 
            d="M15,2 Q20,2 22,7 Q24,2 27,5 Q30,8 28,12 Q26,16 24,19 Q21,23 19,24 L15,28 L11,24 Q9,23 6,19 Q4,16 2,12 Q0,8 3,5 Q6,2 8,7 Q10,2 15,2 Z" 
            fill={isPointer ? "#ffb6e1" : "#ffc8e9"}
            stroke="#ff69b4"
            strokeWidth="1"
            filter="url(#shadow)"
            className="transition-all duration-300"
          />
          {/* Toe beans */}
          <circle cx="8" cy="10" r="1.8" fill="#ff69b4" opacity="0.8" />
          <circle cx="15" cy="8" r="1.8" fill="#ff69b4" opacity="0.8" />
          <circle cx="22" cy="10" r="1.8" fill="#ff69b4" opacity="0.8" />
          <circle cx="12" cy="14" r="1.5" fill="#ff69b4" opacity="0.8" />
          <circle cx="18" cy="14" r="1.5" fill="#ff69b4" opacity="0.8" />
          
          {/* Pulse effect for hover state */}
          {isPointer && (
            <circle cx="15" cy="15" r="5" fill="#ff69b4" opacity="0.5">
              <animate 
                attributeName="r" 
                values="5;7;5" 
                dur="1.5s" 
                repeatCount="indefinite" 
              />
              <animate 
                attributeName="opacity" 
                values="0.5;0.3;0.5" 
                dur="1.5s" 
                repeatCount="indefinite" 
              />
            </circle>
          )}
        </svg>
      </div>
    </div>
  );
};