'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-kauri-dark/95 backdrop-blur-md shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="#home" className="flex items-center">
              <Image
                src="/logo.png"
                alt="Kauri Logo"
                width={120}
                height={40}
                className="h-10 w-auto brightness-0 invert"
                priority
              />
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a
              href="#home"
              className={`transition-colors hover:text-kauri-copper ${
                isScrolled ? 'text-kauri-white' : 'text-kauri-white'
              }`}
            >
              Home
            </a>
            <a
              href="#about"
              className={`transition-colors hover:text-kauri-copper ${
                isScrolled ? 'text-kauri-white' : 'text-kauri-white'
              }`}
            >
              About
            </a>
            <a
              href="#day-night"
              className={`transition-colors hover:text-kauri-copper ${
                isScrolled ? 'text-kauri-white' : 'text-kauri-white'
              }`}
            >
              Day & Night
            </a>
            <a
              href="#gallery"
              className={`transition-colors hover:text-kauri-copper ${
                isScrolled ? 'text-kauri-white' : 'text-kauri-white'
              }`}
            >
              Gallery
            </a>
            <a
              href="#contact"
              className={`transition-colors hover:text-kauri-copper ${
                isScrolled ? 'text-kauri-white' : 'text-kauri-white'
              }`}
            >
              Contact
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg transition-colors text-kauri-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isMobileMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-kauri-teal/30">
            <div className="flex flex-col space-y-4">
              <a
                href="#home"
                className="transition-colors hover:text-kauri-copper text-kauri-white"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Home
              </a>
              <a
                href="#about"
                className="transition-colors hover:text-kauri-copper text-kauri-white"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                About
              </a>
              <a
                href="#day-night"
                className="transition-colors hover:text-kauri-copper text-kauri-white"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Day & Night
              </a>
              <a
                href="#gallery"
                className="transition-colors hover:text-kauri-copper text-kauri-white"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Gallery
              </a>
              <a
                href="#contact"
                className="transition-colors hover:text-kauri-copper text-kauri-white"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Contact
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
