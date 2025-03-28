'use client'

import { useState, useRef, useEffect } from 'react'
import Image from 'next/image'
import { cn } from '@/lib/utils'
import { useInView } from 'react-intersection-observer'

interface VideoThumbnailProps {
  src: string
  className?: string
  onLoad?: () => void
  onClick?: () => void
  priority?: boolean
}

export function VideoThumbnail({
  src,
  className,
  onLoad,
  onClick,
  priority = false,
}: VideoThumbnailProps) {
  const [thumbnail, setThumbnail] = useState<string | null>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isLoaded, setIsLoaded] = useState(false)
  const [error, setError] = useState<string | null>(null)
  
  // Use intersection observer for lazy loading
  const { ref: observerRef, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
    rootMargin: '200px',
    skip: priority, // Skip observer if priority is true
  })
  
  // Should load video based on priority or if it's in view
  const shouldLoadVideo = priority || inView
  
  // Generate thumbnail from video
  useEffect(() => {
    // If we shouldn't load the video yet, return early
    if (!shouldLoadVideo) return
    
    const video = videoRef.current
    const canvas = canvasRef.current
    
    if (!video || !canvas) return
    
    // Handle video metadata loaded
    const handleMetadataLoaded = () => {
      // Set video to a specific time to capture thumbnail
      // Try 1/4 of the way through for potentially better thumbnail
      if (video.duration) {
        video.currentTime = Math.min(video.duration / 4, 1);
      } else {
        video.currentTime = 0.5; // Fallback to 0.5 seconds
      }
    }
    
    // Handle time update
    const handleTimeUpdate = () => {
      if (thumbnail || !video.videoWidth) return
      
      // Set canvas dimensions to match video
      canvas.width = video.videoWidth
      canvas.height = video.videoHeight
      
      // Draw video frame to canvas
      const ctx = canvas.getContext('2d')
      if (ctx) {
        try {
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height)
          
          // Convert canvas to data URL
          const dataUrl = canvas.toDataURL('image/jpeg', 0.7) // Lower quality to improve performance
          setThumbnail(dataUrl)
          setIsLoaded(true)
          if (onLoad) onLoad()
        } catch (err) {
          console.error('Error generating thumbnail:', err)
          setError('Failed to generate thumbnail')
        }
      }
    }
    
    // Handle video errors
    const handleError = (e: Event) => {
      console.error('Error loading video:', e)
      setError('Failed to load video')
    }
    
    // Set up event listeners
    video.addEventListener('loadedmetadata', handleMetadataLoaded)
    video.addEventListener('timeupdate', handleTimeUpdate)
    video.addEventListener('error', handleError)
    
    // Load video (muted and only preload metadata)
    video.muted = true
    video.preload = 'metadata'
    video.src = src
    video.load() // Explicitly call load to ensure it starts loading
    
    return () => {
      // Clean up event listeners
      video.removeEventListener('loadedmetadata', handleMetadataLoaded)
      video.removeEventListener('timeupdate', handleTimeUpdate)
      video.removeEventListener('error', handleError)
      
      // Cancel any pending video loading
      video.src = ''
      video.load()
    }
  }, [src, onLoad, thumbnail, shouldLoadVideo])
  
  // Show fallback if there's an error
  if (error) {
    return (
      <div className={cn(
        "relative w-full h-full flex items-center justify-center bg-gray-800", 
        className
      )}>
        <div className="text-center p-4">
          <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center mx-auto mb-2">
            <svg className="w-6 h-6 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <p className="text-sm text-gray-400">Failed to load video</p>
        </div>
      </div>
    )
  }
  
  return (
    <div ref={observerRef} className="w-full h-full">
      <video ref={videoRef} className="hidden" />
      <canvas ref={canvasRef} className="hidden" />
      {thumbnail ? (
        <div 
          className={cn(
            "relative w-full h-full cursor-pointer bg-black", 
            className
          )}
          onClick={onClick}
        >
          <Image 
            src={thumbnail} 
            alt="Video thumbnail" 
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
            <div className="w-16 h-16 rounded-full bg-black/60 flex items-center justify-center backdrop-blur-sm hover:bg-black/80 transition-colors">
              <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8 5V19L19 12L8 5Z" fill="currentColor" />
              </svg>
            </div>
          </div>
        </div>
      ) : shouldLoadVideo ? (
        <div className={cn(
          "w-full h-full bg-gray-800 animate-pulse flex items-center justify-center",
          className
        )}>
          <div className="w-16 h-16 rounded-full bg-gray-700/60 flex items-center justify-center backdrop-blur-sm">
            <svg className="w-8 h-8 text-gray-400 animate-pulse" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M8 5V19L19 12L8 5Z" fill="currentColor" />
            </svg>
          </div>
        </div>
      ) : (
        <div className={cn(
          "w-full h-full bg-gray-800/50 flex items-center justify-center",
          className
        )}>
          <div className="w-16 h-16 rounded-full bg-gray-700/30 flex items-center justify-center">
            <svg className="w-8 h-8 text-gray-500" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M8 5V19L19 12L8 5Z" fill="currentColor" />
            </svg>
          </div>
        </div>
      )}
    </div>
  )
}
