'use client'

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Check, ChevronLeft, ChevronRight } from 'lucide-react'
import Image from 'next/image'
import { useState, useEffect } from 'react'

const CAMPUS_IMAGES = [
  { src: '/campus-1.jpg', alt: 'University Event and Dignitaries' },
  { src: '/campus-2.jpg', alt: 'Historic Campus Architecture' },
  { src: '/campus-3.jpg', alt: 'Campus Procession and Ceremony' },
  { src: '/campus-4.jpg', alt: 'Alumni Cultural Performance' },
  { src: '/campus-5.jpg', alt: 'War Trophy Tank on Campus' },
]

export default function About() {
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
  const visionPoints = [
    'Foster intellectual curiosity and critical thinking',
    'Promote research and innovation across disciplines',
    'Develop socially responsible global citizens',
    'Create an inclusive and diverse community'
  ]

  const missionPoints = [
    'Provide world-class education through innovative teaching methods',
    'Conduct cutting-edge research that contributes to society',
    'Engage with industry and community for mutual growth',
    'Develop skilled, ethical, and compassionate professionals'
  ]

  const leadership = [
    {
      name: 'Prof. Rajesh Verma',
      title: 'Vice Chancellor',
      bio: 'Ph.D. in Physics with 25 years of academic leadership experience'
    },
    {
      name: 'Dr. Priya Sharma',
      title: 'Pro Vice Chancellor',
      bio: 'Specializes in Higher Education Policy and Institutional Development'
    },
    {
      name: 'Prof. Amit Kumar',
      title: 'Registrar',
      bio: 'Master\'s in Administration with expertise in academic governance'
    },
    {
      name: 'Dr. Neha Singh',
      title: 'Dean of Academics',
      bio: 'Ph.D. in Education with focus on curriculum development'
    }
  ]

  const achievements = [
    { label: 'Years of Excellence', value: '150+' },
    { label: 'Academic Departments', value: '40+' },
    { label: 'Faculty Members', value: '800+' },
    { label: 'Student Alumni', value: '100K+' },
    { label: 'Research Centers', value: '50+' },
    { label: 'Global Partnerships', value: '60+' }
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary via-primary to-primary/80 text-primary-foreground py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <h1 className="font-serif text-5xl md:text-6xl font-bold mb-4">About Our University</h1>
            <p className="text-lg text-primary-foreground/90 max-w-2xl">
              Discover the rich legacy, values, and vision that guide University of Allahabad
            </p>
          </div>
        </section>

        {/* History Section */}
        <section className="py-20 px-4 bg-background">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <span className="text-accent font-semibold text-sm">OUR HISTORY</span>
                <h2 className="font-serif text-4xl font-bold text-foreground mt-2 mb-6">
                  A Legacy Since 1873
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Established in 1873, the University of Allahabad is one of India&apos;s oldest and most prestigious institutions of higher learning. Founded during the British Raj, the university has evolved into a beacon of academic excellence and research innovation.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Over the past 150 years, our institution has contributed significantly to the intellectual, cultural, and scientific development of India. From producing freedom fighters and intellectuals to pioneering researchers, the university&apos;s alumni have made indelible marks on society.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Today, with a commitment to excellence and innovation, we continue our mission to educate, inspire, and empower the next generation of leaders and change-makers.
                </p>
              </div>
              <div className="relative">
                <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl aspect-square flex items-center justify-center border border-border">
                  <div className="text-center">
                    <div className="text-7xl mb-4">📚</div>
                    <p className="text-foreground/60 font-serif text-lg">Est. 1873</p>
                    <p className="text-muted-foreground text-sm">150+ Years Legacy</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Vision & Mission */}
        <section id="history" className="py-20 px-4 bg-secondary">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12">
              <Card className="border-border">
                <CardContent className="p-8">
                  <Badge className="bg-accent text-white mb-4">VISION</Badge>
                  <h3 className="font-serif text-2xl font-bold text-foreground mb-6">
                    Our Vision
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    To be a globally recognized institution that advances knowledge, fosters innovation, and empowers individuals to create positive change in the world.
                  </p>
                  <ul className="space-y-3">
                    {visionPoints.map((point, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <Check size={20} className="text-accent flex-shrink-0 mt-0.5" />
                        <span className="text-foreground">{point}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardContent className="p-8">
                  <Badge className="bg-primary text-white mb-4">MISSION</Badge>
                  <h3 className="font-serif text-2xl font-bold text-foreground mb-6">
                    Our Mission
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    To provide transformative education and conduct impactful research that addresses societal challenges while developing ethical and skilled professionals.
                  </p>
                  <ul className="space-y-3">
                    {missionPoints.map((point, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <Check size={20} className="text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-foreground">{point}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Achievements */}
        <section className="py-20 px-4 bg-background">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-accent font-semibold text-sm">BY THE NUMBERS</span>
              <h2 className="font-serif text-4xl font-bold text-foreground mt-2">Our Achievements</h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
              {achievements.map((item, i) => (
                <div key={i} className="text-center">
                  <p className="font-serif text-5xl font-bold text-primary mb-2">{item.value}</p>
                  <p className="text-muted-foreground">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Leadership */}
        <section id="leadership" className="py-20 px-4 bg-secondary">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-accent font-semibold text-sm">LEADERSHIP</span>
              <h2 className="font-serif text-4xl font-bold text-foreground mt-2">Meet Our Leaders</h2>
              <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
                Experienced visionaries guiding the university towards excellence
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {leadership.map((leader, i) => (
                <Card key={i} className="border-border text-center hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="w-24 h-24 bg-gradient-to-br from-primary to-primary/70 rounded-full mx-auto mb-4 flex items-center justify-center text-white font-serif text-2xl font-bold">
                      {leader.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <h3 className="font-serif font-bold text-lg text-foreground mb-1">
                      {leader.name}
                    </h3>
                    <p className="text-accent font-semibold text-sm mb-3">{leader.title}</p>
                    <p className="text-muted-foreground text-sm">{leader.bio}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Campus Overview */}
        <section className="py-20 px-4 bg-background">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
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
              <div>
                <span className="text-accent font-semibold text-sm">CAMPUS OVERVIEW</span>
                <h2 className="font-serif text-4xl font-bold text-foreground mt-2 mb-6">
                  World-Class Facilities
                </h2>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-start gap-3">
                    <span className="text-accent font-bold text-lg">→</span>
                    <div>
                      <p className="font-semibold text-foreground">Modern Laboratories</p>
                      <p className="text-muted-foreground text-sm">State-of-the-art research facilities across all departments</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-accent font-bold text-lg">→</span>
                    <div>
                      <p className="font-semibold text-foreground">Comprehensive Library</p>
                      <p className="text-muted-foreground text-sm">Over 500,000 books and digital resources</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-accent font-bold text-lg">→</span>
                    <div>
                      <p className="font-semibold text-foreground">Sports & Recreation</p>
                      <p className="text-muted-foreground text-sm">Olympic-size facilities for diverse sports</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-accent font-bold text-lg">→</span>
                    <div>
                      <p className="font-semibold text-foreground">Student Accommodations</p>
                      <p className="text-muted-foreground text-sm">Safe and comfortable hostels on campus</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
