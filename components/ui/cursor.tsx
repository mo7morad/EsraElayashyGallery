"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export const DotCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(true); // Default to true to avoid flash
  const [isClicking, setIsClicking] = useState(false);
  useTheme(); // Retain the hook call if needed for side effects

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

    const updateCursorPosition = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    // Only add mouse event listeners if not on mobile
    if (!isMobile) {
      window.addEventListener("mousemove", updateCursorPosition);
      window.addEventListener("mousedown", handleMouseDown);
      window.addEventListener("mouseup", handleMouseUp);
    }

    return () => {
      window.removeEventListener("mousemove", updateCursorPosition);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener('resize', checkIfMobile);
    };
  }, [isMobile]);

  // Don't render the cursor on mobile devices
  if (isMobile) return null;

  return (
    <>
      {/* Main cursor - flower shape */}
      <motion.div
        className="pointer-events-none fixed z-[999] -translate-x-1/2 -translate-y-1/2"
        animate={{
          x: position.x,
          y: position.y,
          scale: isClicking ? 0.8 : 1,
          opacity: 0.85
        }}
        transition={{
          type: "spring",
          damping: 25,
          stiffness: 300,
          mass: 0.5
        }}
      >
        <div className="relative">
          {/* Flower/star shape with gradient */}
          <div
            className={`absolute ${isClicking ? "scale-90" : "scale-100"} transition-transform`}
            style={{
              width: "24px",
              height: "24px",
              backgroundImage: "radial-gradient(circle, #ec4899 0%, #8b5cf6 50%, #60a5fa 100%)",
              borderRadius: "24px",
              transform: "rotate(45deg)",
              filter: "blur(1px)",
              animation: "cursorPulse 2s infinite"
            }}
          ></div>

          {/* Petals */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
            <motion.div
              key={angle}
              className="absolute"
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "50%",
                background: "rgba(255, 255, 255, 0.8)",
                left: "6px",
                top: "6px",
                transformOrigin: "center",
                transform: `rotate(${angle}deg) translate(10px)`,
                opacity: 0.5,
              }}
              animate={{ 
                scale: isClicking ? 0.7 : [0.9, 1.1, 0.9], 
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity,
                repeatType: "reverse",
                delay: angle / 1000 
              }}
            />
          ))}

          {/* Center dot */}
          <motion.div
            className="absolute left-[8px] top-[8px] w-2 h-2 rounded-full bg-white"
            animate={{
              scale: isClicking ? 0.7 : [0.8, 1.2, 0.8],
            }}
            transition={{ 
              duration: 1.5, 
              repeat: Infinity,
              repeatType: "reverse"
            }}
          />
        </div>
      </motion.div>

      {/* Sparkle trail */}
      <motion.div 
        className="pointer-events-none fixed z-[999] -translate-x-1/2 -translate-y-1/2"
        animate={{
          x: position.x,
          y: position.y,
        }}
        transition={{
          type: "spring",
          damping: 35,
          stiffness: 200,
          mass: 1.2,
          delay: 0.08
        }}
      >
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute bg-pink-300 rounded-full"
            style={{
              width: (3 - i) * 3,
              height: (3 - i) * 3,
              opacity: 0.3 - i * 0.1,
              top: i * 2,
              left: i * 2
            }}
            animate={{
              scale: [1, 0],
              opacity: [0.3 - i * 0.1, 0],
            }}
            transition={{
              duration: 0.5,
              repeat: Infinity,
              repeatDelay: i * 0.2
            }}
          />
        ))}
      </motion.div>
    </>
  );
};