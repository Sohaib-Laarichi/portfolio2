"use client"

import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"

export function AnimatedBackground() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect()
        setMousePosition({
          x: (e.clientX - rect.left) / rect.width,
          y: (e.clientY - rect.top) / rect.height,
        })
      }
    }

    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      })
    }

    handleResize()
    window.addEventListener("mousemove", handleMouseMove)
    window.addEventListener("resize", handleResize)
    
    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("resize", handleResize)
    }
  }, [])

  return (
    <div ref={containerRef} className="fixed inset-0 -z-10 overflow-hidden">
      {/* Gradient de base amélioré */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-black to-slate-900" />
      
      {/* SVG animé amélioré */}
      <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          <filter id="blur">
            <feGaussianBlur in="SourceGraphic" stdDeviation="50" />
          </filter>
          <radialGradient id="grad1" cx="30%" cy="30%">
            <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.4" />
            <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="grad2" cx="70%" cy="70%">
            <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.35" />
            <stop offset="50%" stopColor="#6366f1" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="grad3" cx="50%" cy="10%">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.3" />
            <stop offset="50%" stopColor="#0891b2" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Cercles de gradient animés améliorés */}
        <motion.circle
          cx="20%"
          cy="30%"
          r="600"
          fill="url(#grad1)"
          filter="url(#blur)"
          animate={{
            cx: ["20%", "35%", "20%"],
            cy: ["30%", "45%", "30%"],
            r: [600, 750, 600],
          }}
          transition={{ duration: 25, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        />
        <motion.circle
          cx="80%"
          cy="70%"
          r="550"
          fill="url(#grad2)"
          filter="url(#blur)"
          animate={{
            cx: ["80%", "70%", "80%"],
            cy: ["70%", "55%", "70%"],
            r: [550, 700, 550],
          }}
          transition={{ duration: 30, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 3 }}
        />
        <motion.circle
          cx="50%"
          cy="10%"
          r="400"
          fill="url(#grad3)"
          filter="url(#blur)"
          animate={{
            cx: ["50%", "60%", "40%", "50%"],
            cy: ["10%", "20%", "15%", "10%"],
            r: [400, 500, 450, 400],
          }}
          transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 1 }}
        />
      </svg>

      {/* Grille animée améliorée */}
      <motion.div
        className="absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage: `
            linear-gradient(0deg, transparent 24%, rgba(14, 165, 233, 0.3) 25%, rgba(14, 165, 233, 0.3) 26%, transparent 27%, transparent 74%, rgba(14, 165, 233, 0.3) 75%, rgba(14, 165, 233, 0.3) 76%, transparent 77%, transparent),
            linear-gradient(90deg, transparent 24%, rgba(99, 102, 241, 0.25) 25%, rgba(99, 102, 241, 0.25) 26%, transparent 27%, transparent 74%, rgba(99, 102, 241, 0.25) 75%, rgba(99, 102, 241, 0.25) 76%, transparent 77%, transparent)
          `,
          backgroundSize: "80px 80px",
        }}
        animate={{
          backgroundPosition: ["0 0", "80px 80px"],
        }}
        transition={{ duration: 50, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
      />

      {/* Particules flottantes avec positions fixes pour éviter l'erreur d'hydratation */}
      <motion.div
        className="absolute w-3 h-3 bg-blue-400/50 rounded-full shadow-lg shadow-blue-400/25"
        style={{
          top: "15%",
          left: "20%",
        }}
        animate={{
          y: ["-20px", "20px", "-20px"],
          x: ["-10px", "10px", "-10px"],
          opacity: [0.5, 1, 0.5],
          scale: [0.8, 1.4, 0.8],
        }}
        transition={{
          duration: 8,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
          delay: 0,
        }}
      />
      
      <motion.div
        className="absolute w-3 h-3 bg-purple-400/45 rounded-full shadow-lg shadow-purple-400/25"
        style={{
          top: "35%",
          left: "75%",
        }}
        animate={{
          y: ["-15px", "25px", "-15px"],
          x: ["-15px", "8px", "-15px"],
          opacity: [0.4, 0.9, 0.4],
          scale: [0.6, 1.5, 0.6],
        }}
        transition={{
          duration: 10,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
          delay: 2,
        }}
      />
      
      <motion.div
        className="absolute w-3 h-3 bg-cyan-400/50 rounded-full shadow-lg shadow-cyan-400/25"
        style={{
          top: "65%",
          left: "30%",
        }}
        animate={{
          y: ["-18px", "18px", "-18px"],
          x: ["-12px", "12px", "-12px"],
          opacity: [0.6, 1, 0.6],
          scale: [0.9, 1.3, 0.9],
        }}
        transition={{
          duration: 12,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
          delay: 4,
        }}
      />
      
      <motion.div
        className="absolute w-3 h-3 bg-blue-300/55 rounded-full shadow-lg shadow-blue-300/25"
        style={{
          top: "85%",
          left: "80%",
        }}
        animate={{
          y: ["-22px", "15px", "-22px"],
          x: ["-8px", "14px", "-8px"],
          opacity: [0.5, 0.95, 0.5],
          scale: [0.7, 1.6, 0.7],
        }}
        transition={{
          duration: 9,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
          delay: 6,
        }}
      />
      
      <motion.div
        className="absolute w-3 h-3 bg-indigo-400/45 rounded-full shadow-lg shadow-indigo-400/25"
        style={{
          top: "25%",
          left: "50%",
        }}
        animate={{
          y: ["-25px", "20px", "-25px"],
          x: ["-5px", "15px", "-5px"],
          opacity: [0.5, 1, 0.5],
          scale: [0.8, 1.4, 0.8],
        }}
        transition={{
          duration: 11,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
          delay: 8,
        }}
      />
      
      <motion.div
        className="absolute w-3 h-3 bg-teal-400/50 rounded-full shadow-lg shadow-teal-400/25"
        style={{
          top: "55%",
          left: "10%",
        }}
        animate={{
          y: ["-16px", "24px", "-16px"],
          x: ["-13px", "9px", "-13px"],
          opacity: [0.55, 1, 0.55],
          scale: [0.9, 1.5, 0.9],
        }}
        transition={{
          duration: 13,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
          delay: 10,
        }}
      />

      {/* Cercles pulsants améliorés */}
      <motion.div
        className="absolute w-96 h-96 rounded-full border-2 border-blue-500/40"
        style={{
          top: "8%",
          left: "3%",
        }}
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.6, 0.2, 0.6],
          borderColor: ["rgba(59, 130, 246, 0.4)", "rgba(99, 102, 241, 0.6)", "rgba(59, 130, 246, 0.4)"],
        }}
        transition={{ duration: 12, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute w-80 h-80 rounded-full border-2 border-purple-500/35"
        style={{
          bottom: "12%",
          right: "8%",
        }}
        animate={{
          scale: [1, 1.25, 1],
          opacity: [0.5, 0.15, 0.5],
          borderColor: ["rgba(139, 92, 246, 0.35)", "rgba(168, 85, 247, 0.55)", "rgba(139, 92, 246, 0.35)"],
        }}
        transition={{ duration: 15, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 2 }}
      />

      <motion.div
        className="absolute w-64 h-64 rounded-full border border-cyan-400/40"
        style={{
          top: "45%",
          left: "75%",
        }}
        animate={{
          scale: [1, 1.4, 1],
          opacity: [0.45, 0.1, 0.45],
          rotate: [0, 180, 360],
        }}
        transition={{ duration: 18, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 4 }}
      />

      {/* Effet parallaxe avancé */}
      <motion.div
        className="absolute top-0 left-0 w-full h-full pointer-events-none"
        animate={{
          x: mousePosition.x * 40 - 20,
          y: mousePosition.y * 40 - 20,
        }}
        transition={{ type: "spring", stiffness: 200, damping: 30 }}
      >
        <div className="absolute w-96 h-96 rounded-full bg-gradient-to-br from-blue-500/20 via-purple-500/15 to-transparent blur-3xl top-1/3 left-1/4" />
        <div className="absolute w-80 h-80 rounded-full bg-gradient-to-tr from-cyan-400/15 via-blue-500/12 to-transparent blur-3xl bottom-1/4 right-1/3" />
      </motion.div>

      {/* Overlay gradient final */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/20 pointer-events-none" />
    </div>
  )
}
