import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { BookOpen, Microscope, Globe, Code } from 'lucide-react'

export function FeaturedProgramsSection() {
  const programs = [
    {
      icon: BookOpen,
      title: 'Liberal Arts & Sciences',
      description: 'Comprehensive programs in humanities, social sciences, and natural sciences',
      count: '120+ Courses'
    },
    {
      icon: Microscope,
      title: 'Engineering & Technology',
      description: 'Cutting-edge programs in engineering disciplines and computer science',
      count: '45+ Programs'
    },
    {
      icon: Globe,
      title: 'Commerce & Business',
      description: 'Business administration, economics, and management programs',
      count: '35+ Programs'
    },
    {
      icon: Code,
      title: 'Research & Innovation',
      description: 'World-class research facilities and innovation hubs',
      count: '50+ Centers'
    }
  ]

  return (
    <section id="programs" className="py-20 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-accent font-semibold text-sm">ACADEMIC EXCELLENCE</span>
          <h2 className="font-serif text-4xl font-bold text-foreground mt-2 mb-4">Featured Programs</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Choose from our diverse range of undergraduate and postgraduate programs designed to shape future leaders
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          {programs.map((prog, i) => {
            const Icon = prog.icon
            return (
              <Card key={i} className="border-border hover:border-accent hover:shadow-lg transition-all">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center text-white mb-6">
                    <Icon size={32} />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-foreground mb-3">{prog.title}</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4 text-sm">{prog.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-accent">{prog.count}</span>
                    <Link href="/admissions#courses" className="text-accent hover:text-accent/80 font-semibold text-sm">
                      Learn More →
                    </Link>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="text-center">
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
            <Link href="/departments">View All Programs</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
