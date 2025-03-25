"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export const DotCursor = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isPointer, setIsPointer] = useState(false);
  const [isMobile, setIsMobile] = useState(true); // Default to true to avoid flash
  const [isClicking, setIsClicking] = useState(false);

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

    if (isMobile) return;

    // Handle cursor movement with throttling for performance
    let lastKnownX = 0;
    let lastKnownY = 0;
    let ticking = false;

    const handlePointerMove = (e: PointerEvent) => {
      lastKnownX = e.clientX;
      lastKnownY = e.clientY;

      if (!ticking) {
        window.requestAnimationFrame(() => {
          setPosition({ x: lastKnownX, y: lastKnownY });
          ticking = false;
        });
        ticking = true;
      }
    };

    // Handle hover state for interactive elements
    const handlePointerOver = (e: PointerEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive = 
        target.tagName.toLowerCase() === 'button' || 
        target.tagName.toLowerCase() === 'a' ||
        target.closest('button') !== null ||
        target.closest('a') !== null ||
        target.getAttribute('role') === 'button' ||
        window.getComputedStyle(target).cursor === 'pointer';
      
      setIsPointer(isInteractive);
    };

    // Handle clicking state
    const handlePointerDown = () => setIsClicking(true);
    const handlePointerUp = () => setIsClicking(false);

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerover', handlePointerOver);
    window.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointerup', handlePointerUp);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerover', handlePointerOver);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('resize', checkIfMobile);
    };
  }, [isMobile]);

  if (isMobile) return null;

  return (
    <div 
      className="fixed top-0 left-0 pointer-events-none z-[999]"
      style={{
        transform: `translate(${position.x}px, ${position.y}px)`,
        transition: 'transform 0.05s ease',
        willChange: 'transform'
      }}
    >
      <div 
        className={`kitty-cursor ${isPointer ? "kitty-hover" : ""} ${isClicking ? "kitty-click" : ""}`}
        style={{
          transform: "translate(-50%, -50%)"
        }}
      >
        <Image
          src="/images/kitty-cursor.png" // You'll need to add this image to your public folder
          alt="Kitty cursor"
          width={isPointer ? 40 : 35}
          height={isPointer ? 40 : 35}
          className="drop-shadow-lg transition-all duration-200"
          priority
        />
        {isPointer && (
          <div className="paw-print absolute bottom-[-2px] right-[-2px]">
            <span className="block w-2 h-2 rounded-full bg-pink-400/70 animate-pulse"></span>
          </div>
        )}
      </div>
    </div>
  );
};