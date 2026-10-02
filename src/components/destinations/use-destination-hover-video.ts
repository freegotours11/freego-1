"use client"

import { useRef, useState } from "react"
import { useReducedMotion } from "motion/react"

export function useDestinationHoverVideo() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const shouldReduceMotion = useReducedMotion()

  function play() {
    if (shouldReduceMotion) return
    const video = videoRef.current
    if (video) void video.play().catch(() => setIsPlaying(false))
  }

  function pause() {
    const video = videoRef.current
    if (video) {
      video.pause()
      video.currentTime = 0
    }
    setIsPlaying(false)
  }

  return {
    videoRef,
    isPlaying,
    play,
    pause,
    onVideoPlay: () => setIsPlaying(true),
    onVideoPause: () => setIsPlaying(false),
  }
}