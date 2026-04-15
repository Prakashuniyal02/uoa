'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { CheckCircle, ChevronLeft, ChevronRight } from 'lucide-react'
import { useState, useEffect } from 'react'

const CAMPUS_IMAGES = [
  { src: '/campus-1.jpg', alt: 'University Event and Dignitaries' },
  { src: '/campus-2.jpg', alt: 'Historic Campus Architecture' },
  { src: '/campus-3.jpg', alt: 'Campus Procession and Ceremony' },
  { src: '/campus-4.jpg', alt: 'Alumni Cultural Performance' },
  { src: '/campus-5.jpg', alt: 'War Trophy Tank on Campus' },
]

export function AboutSection() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % CAMPUS_IMAGES.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % CAMPUS_IMAGES.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + CAMPUS_IMAGES.length) % CAMPUS_IMAGES.length)
  }
  const highlights = [
    'Over 150 years of academic excellence',
    'World-class faculty and researchers',
    'Modern infrastructure and facilities',
    'Strong industry connections',
    'Global alumni network',
    'Focus on research and innovation'
  ]

  return (
    <section className="py-20 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image Carousel */}
          <div className="relative">
            <div className="relative w-full aspect-square rounded-2xl overflow-hidden border-4 border-border shadow-2xl">
              {/* Image Container */}
              <div className="relative w-full h-full">
                {CAMPUS_IMAGES.map((image, index) => (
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

              {/* Previous Button */}
              <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-all"
                aria-label="Previous slide"
              >
                <ChevronLeft size={24} />
              </button>

              {/* Next Button */}
              <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-all"
                aria-label="Next slide"
              >
                <ChevronRight size={24} />
              </button>

              {/* Slide Indicators */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex gap-2">
                {CAMPUS_IMAGES.map((_, index) => (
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
            </div>
          </div>

          {/* Content */}
          <div>
            <span className="text-accent font-semibold text-sm">ABOUT THE UNIVERSITY</span>
            <h2 className="font-serif text-4xl font-bold text-foreground mt-2 mb-6">
              A Legacy of Excellence
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              University of Allahabad stands as a beacon of higher education in India, committed to fostering intellectual growth, research advancement, and societal development. Our institution has consistently produced leaders, scholars, and innovators who have made significant contributions to their fields and society.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              We believe in holistic education that combines academic rigor with practical learning, preparing students not just for careers, but for life. Our diverse community of learners and educators creates an environment where ideas flourish and innovation thrives.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {highlights.map((highlight, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle size={20} className="text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-foreground text-sm">{highlight}</span>
                </div>
              ))}
            </div>

            <Button asChild className="bg-primary hover:bg-primary/90">
              <Link href="/about">Learn More About Us</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
