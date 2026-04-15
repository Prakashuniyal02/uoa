'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { useState, useEffect } from 'react'

const CAROUSEL_IMAGES = [
  { src: '/event-1.jpg', alt: 'Alumni Felicitation Ceremony' },
  { src: '/event-2.jpg', alt: 'Alumni Meet and Family Fiesta' },
  { src: '/event-3.jpeg', alt: 'Alumni Homecoming Event' },
]

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % CAROUSEL_IMAGES.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % CAROUSEL_IMAGES.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + CAROUSEL_IMAGES.length) % CAROUSEL_IMAGES.length)
  }

  return (
    <section className="relative w-full overflow-hidden min-h-screen flex items-center text-primary-foreground">
      {/* Full-width Background Carousel */}
      <div className="absolute inset-0 z-0">
        <div className="relative w-full h-full">
          {CAROUSEL_IMAGES.map((image, index) => (
            <Image
              key={index}
              src={image.src}
              alt={image.alt}
              fill
              className={`object-cover transition-opacity duration-1000 ${
                index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
              priority={index === 0}
            />
          ))}
        </div>

        {/* Dark Overlay for Text Readability */}
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* Carousel Navigation Buttons */}
      <button
        onClick={prevSlide}
        className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-20 bg-black/50 hover:bg-black/70 text-white p-2 sm:p-3 rounded-full transition-all"
        aria-label="Previous slide"
      >
        <ChevronLeft size={24} />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-20 bg-black/50 hover:bg-black/70 text-white p-2 sm:p-3 rounded-full transition-all"
        aria-label="Next slide"
      >
        <ChevronRight size={24} />
      </button>

      {/* Centered Content */}
      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-4xl mx-auto text-center flex flex-col justify-center items-center min-h-screen">
          <div className="space-y-6">
            <div>
              <span className="inline-block px-4 py-2 bg-accent/30 text-accent rounded-full text-sm font-semibold mb-4">
                Welcome to Excellence
              </span>
              <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-balance text-white">
                University of Allahabad
              </h1>
            </div>

            <p className="text-lg md:text-xl text-white/90 leading-relaxed max-w-2xl mx-auto">
              A legacy of over 150 years of academic excellence, research innovation, and shaping minds for global leadership.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
              <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 gap-2">
                <Link href="/admissions">
                  Apply Now <ArrowRight size={20} />
                </Link>
              </Button>
              <Button asChild size="lg" className="border-2 border-white text-white bg-transparent hover:bg-white hover:text-primary transition-all">
                <Link href="#programs">Explore Programs</Link>
              </Button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-white/20 max-w-lg mx-auto">
              <div>
                <p className="font-serif text-3xl font-bold text-white">150+</p>
                <p className="text-sm text-white/80">Years Legacy</p>
              </div>
              <div>
                <p className="font-serif text-3xl font-bold text-white">15K+</p>
                <p className="text-sm text-white/80">Students</p>
              </div>
              <div>
                <p className="font-serif text-3xl font-bold text-white">40+</p>
                <p className="text-sm text-white/80">Departments</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Slide Indicators at Bottom */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {CAROUSEL_IMAGES.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-2 h-2 rounded-full transition-all ${
              index === currentSlide
                ? 'bg-white w-6'
                : 'bg-white/50 hover:bg-white/75'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
