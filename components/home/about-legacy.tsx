import { Award, BookOpen, Globe, Lightbulb } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

export function AboutLegacySection() {
  const highlights = [
    {
      icon: Award,
      title: 'Academic Excellence',
      description: 'Over 150 years of educational leadership and academic innovation'
    },
    {
      icon: Lightbulb,
      title: 'Innovation & Research',
      description: 'Pioneering research programs advancing knowledge and society'
    },
    {
      icon: Globe,
      title: 'Global Community',
      description: 'Diverse student body with international partnerships and collaborations'
    },
    {
      icon: BookOpen,
      title: 'Holistic Development',
      description: 'Nurturing intellectual, cultural, and personal growth of students'
    }
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-background via-secondary/30 to-background">
      <div className="w-full max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
            About the University
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            A Legacy of Excellence spanning over 150 years of academic distinction, pioneering research, and shaping leaders for global society
          </p>
        </div>

        {/* Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, i) => {
            const Icon = item.icon
            return (
              <Card key={i} className="border-2 border-border hover:border-accent hover:shadow-lg transition-all duration-300 group overflow-hidden bg-white">
                <CardContent className="p-8">
                  {/* Icon Container */}
                  <div className="mb-6 inline-flex p-3 rounded-xl bg-accent/10 group-hover:bg-accent/20 transition-colors">
                    <Icon size={28} className="text-accent group-hover:scale-110 transition-transform" />
                  </div>

                  {/* Title */}
                  <h3 className="font-serif text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {item.description}
                  </p>

                  {/* Bottom accent bar */}
                  <div className="mt-6 h-1 w-0 bg-accent group-hover:w-12 transition-all duration-300 rounded-full"></div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
