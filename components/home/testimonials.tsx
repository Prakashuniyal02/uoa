'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Star, ChevronLeft, ChevronRight } from 'lucide-react'
import { useState, useEffect } from 'react'

export function TestimonialsSection() {
  const testimonials = [
    {
      name: 'Dr. Rajesh Kumar',
      role: 'Alumni, Class of 2015',
      category: 'Graduate',
      quote: 'My time at University of Allahabad was transformative. The faculty guidance and world-class facilities helped me pursue my dreams in research. Today, I lead a team at a premier research institution.',
      rating: 5
    },
    {
      name: 'Priya Sharma',
      role: 'Current Student, B.Tech',
      category: 'Student',
      quote: 'The university provides an excellent balance between theoretical knowledge and practical skills. The infrastructure and support from faculty members are outstanding.',
      rating: 5
    },
    {
      name: 'Prof. Amit Patel',
      role: 'Industry Partner, Tech Corp',
      category: 'Industry',
      quote: 'We have consistently hired brilliant graduates from University of Allahabad. They bring creativity, technical excellence, and strong work ethics to our organization.',
      rating: 5
    },
    {
      name: 'Ananya Gupta',
      role: 'Alumni, Class of 2018',
      category: 'Graduate',
      quote: 'The interdisciplinary approach and diverse student community enriched my learning experience. I developed connections and knowledge that shaped my successful career.',
      rating: 5
    }
  ]

  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const getVisibleTestimonials = () => {
    return [
      testimonials[currentIndex],
      testimonials[(currentIndex + 1) % testimonials.length],
      testimonials[(currentIndex + 2) % testimonials.length],
    ]
  }

  return (
    <section className="py-20 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-accent font-semibold text-sm">WHAT THEY SAY</span>
          <h2 className="font-serif text-4xl font-bold text-foreground mt-2 mb-4">Voices of Success</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Hear from our students, alumni, and industry partners about their experiences
          </p>
        </div>

        {/* Testimonials Grid Carousel */}
        <div className="relative">
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {getVisibleTestimonials().map((testimonial, idx) => (
              <Card key={idx} className="border-border hover:border-accent hover:shadow-lg transition-all">
                <CardContent className="p-6">
                  {/* Rating */}
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: testimonial.rating }).map((_, j) => (
                      <Star key={j} size={16} className="fill-accent text-accent" />
                    ))}
                  </div>

                  {/* Quote */}
                  <p className="text-foreground leading-relaxed mb-4 italic text-sm">
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>

                  {/* Author */}
                  <div className="border-t border-border pt-4">
                    <p className="font-serif font-bold text-foreground text-sm">{testimonial.name}</p>
                    <p className="text-muted-foreground text-xs">{testimonial.role}</p>
                    <span className="inline-block mt-2 px-2 py-1 bg-accent/10 text-accent text-xs font-semibold rounded-full">
                      {testimonial.category}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-center gap-4">
            <button
              onClick={prevTestimonial}
              className="bg-accent hover:bg-accent/90 text-accent-foreground p-2 rounded-full transition-all"
              aria-label="Previous testimonials"
            >
              <ChevronLeft size={24} />
            </button>

            {/* Slide Indicators */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentIndex
                      ? 'bg-accent w-6'
                      : 'bg-accent/50 hover:bg-accent/75'
                  }`}
                  aria-label={`Go to testimonial group ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextTestimonial}
              className="bg-accent hover:bg-accent/90 text-accent-foreground p-2 rounded-full transition-all"
              aria-label="Next testimonials"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
