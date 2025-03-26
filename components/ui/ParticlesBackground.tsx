'use client'

import React, { useEffect, useState } from 'react'

export function ParticlesBackground() {
  const [mounted, setMounted] = useState(false)
  
  useEffect(() => {
    setMounted(true)
  }, [])
  
  if (!mounted) return null
  
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-[-1]">
      <div className="absolute inset-0 bg-gray-900" style={{ 
        maskImage: 'radial-gradient(white 0%, white 30%, transparent 80%, transparent)',
        WebkitMaskImage: 'radial-gradient(white 0%, white 30%, transparent 80%, transparent)'
      }}/>
      
      {Array.from({ length: 200 }).map((_, index) => (
        <div key={index} className={`circle-container-${index} absolute`}
          style={{ animation: `move-frames-${index} ${28 + Math.random() * 9}s linear ${Math.random() * 37}s infinite` }}>
          <div className="circle" 
            style={{ 
              animation: `fade-frames 200ms infinite, scale-frames 2s ${Math.random() * 4}s infinite` 
            }}
          />
        </div>
      ))}
      
      <style jsx>{`
        @keyframes fade-frames {
          0% { opacity: 1; }
          50% { opacity: 0.7; }
          100% { opacity: 1; }
        }
        
        @keyframes scale-frames {
          0% { transform: scale3d(0.4, 0.4, 1); }
          50% { transform: scale3d(2.2, 2.2, 1); }
          100% { transform: scale3d(0.4, 0.4, 1); }
        }
        
        .circle {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          mix-blend-mode: screen;
          background-image: radial-gradient(
            hsl(180, 100%, 80%),
            hsl(180, 100%, 80%) 10%,
            hsla(180, 100%, 80%, 0) 56%
          );
        }
        
        ${Array.from({ length: 200 }).map((_, i) => {
          const size = Math.floor(Math.random() * 8) + 1;
          const startPositionY = Math.random() * 10 + 100;
          const endPositionY = -startPositionY - Math.random() * 30;
          const startX = Math.random() * 100;
          const endX = Math.random() * 100;
          
          return `
            .circle-container-${i} {
              width: ${size}px;
              height: ${size}px;
              transform: translateY(-10vh);
            }
            
            @keyframes move-frames-${i} {
              from {
                transform: translate3d(${startX}vw, ${startPositionY}vh, 0);
              }
              to {
                transform: translate3d(${endX}vw, ${endPositionY}vh, 0);
              }
            }
          `;
        }).join('\n')}
      `}</style>
    </div>
  )
}
