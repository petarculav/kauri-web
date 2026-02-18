'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'

export default function Hero() {
  const [scrollY, setScrollY] = useState(0)
  const [opacity, setOpacity] = useState(0.7)

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      setScrollY(currentScrollY)
      
      // Calculate opacity: starts at 0.7 (70%) at top, decreases to 0.1 (10%) as user scrolls
      // Assuming the hero section is about 100vh, we'll decrease opacity over that distance
      const heroHeight = window.innerHeight
      const scrollProgress = Math.min(currentScrollY / heroHeight, 1)
      const newOpacity = 0.7 - (scrollProgress * 0.6) // 0.7 to 0.1
      setOpacity(Math.max(newOpacity, 0.1))
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-kauri-teal via-kauri-teal to-kauri-dark text-kauri-white overflow-hidden"
    >
      {/* Background Image with dynamic opacity */}
      <div 
        className="absolute inset-0 z-0 transition-opacity duration-100"
        style={{ opacity }}
      >
        <Image
          src="/nightclub-bg.png"
          alt="Kauri Nightclub"
          fill
          className="object-cover"
          priority
          quality={90}
        />
        {/* Overlay to ensure text readability */}
        <div className="absolute inset-0 bg-gradient-to-br from-kauri-teal/20 via-kauri-teal/30 to-kauri-dark/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-20 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="font-headline text-xl md:text-2xl lg:text-3xl mb-4 font-light animate-fade-in">
          Day & Night Bar
        </p>
        <p className="font-headline text-lg md:text-xl lg:text-2xl mb-8 text-kauri-white/80 animate-fade-in-delay-2">
          Split&apos;s Iconic Experience
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-delay-3">
          <a
            href="#about"
            className="px-8 py-4 bg-kauri-dark text-kauri-teal rounded-full font-semibold hover:bg-kauri-copper hover:text-kauri-white transition-all transform hover:scale-105 shadow-lg"
          >
            Discover More
          </a>
          <a
            href="#contact"
            className="px-8 py-4 border-2 border-kauri-white text-kauri-white rounded-full font-semibold hover:bg-kauri-white hover:text-kauri-dark transition-all transform hover:scale-105"
          >
            Visit Us
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce z-20">
        <svg
          className="w-6 h-6 text-kauri-white"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }
        .animate-fade-in-delay {
          animation: fade-in 1s ease-out 0.3s both;
        }
        .animate-fade-in-delay-2 {
          animation: fade-in 1s ease-out 0.6s both;
        }
        .animate-fade-in-delay-3 {
          animation: fade-in 1s ease-out 0.9s both;
        }
      `}</style>
    </section>
  )
}
