import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Users, BookOpen, Microscope, Globe, Code, PieChart, Award } from 'lucide-react'

export default function Departments() {
  const departments = [
    {
      icon: BookOpen,
      name: 'Department of English',
      faculty: '15',
      students: '450',
      description: 'Excellence in literature, linguistics, and language studies with a focus on critical thinking and creative expression.'
    },
    {
      icon: Globe,
      name: 'Department of History',
      faculty: '12',
      students: '380',
      description: 'Comprehensive study of human civilization, heritage conservation, and archaeological research initiatives.'
    },
    {
      icon: Microscope,
      name: 'Department of Physics',
      faculty: '18',
      students: '520',
      description: 'Advanced research in classical mechanics, quantum physics, and experimental physics with modern laboratories.'
    },
    {
      icon: Code,
      name: 'Department of Computer Science',
      faculty: '20',
      students: '680',
      description: 'Cutting-edge programs in AI, machine learning, cybersecurity, and software engineering with industry partnerships.'
    },
    {
      icon: PieChart,
      name: 'Department of Economics',
      faculty: '14',
      students: '420',
      description: 'In-depth study of microeconomics, macroeconomics, and econometrics with practical applications.'
    },
    {
      icon: Globe,
      name: 'Department of Chemistry',
      faculty: '16',
      students: '480',
      description: 'Research-focused programs in organic, inorganic, and physical chemistry with state-of-the-art facilities.'
    },
    {
      icon: Users,
      name: 'Department of Sociology',
      faculty: '11',
      students: '340',
      description: 'Social sciences education focusing on society, culture, and human behavior with community engagement.'
    },
    {
      icon: Award,
      name: 'Department of Philosophy',
      faculty: '10',
      students: '280',
      description: 'Philosophical inquiry into ethics, metaphysics, epistemology, and contemporary philosophical thought.'
    }
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary via-primary to-primary/80 text-primary-foreground py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <h1 className="font-serif text-5xl md:text-6xl font-bold mb-4">Academic Departments</h1>
            <p className="text-lg text-primary-foreground/90 max-w-2xl">
              Explore our diverse range of departments and academic excellence across multiple disciplines
            </p>
          </div>
        </section>

        {/* Overview */}
        <section className="py-16 px-4 bg-secondary">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <p className="font-serif text-4xl font-bold text-primary mb-2">40+</p>
                <p className="text-foreground">Departments</p>
              </div>
              <div>
                <p className="font-serif text-4xl font-bold text-accent mb-2">800+</p>
                <p className="text-foreground">Faculty Members</p>
              </div>
              <div>
                <p className="font-serif text-4xl font-bold text-primary mb-2">12K+</p>
                <p className="text-foreground">Students</p>
              </div>
            </div>
          </div>
        </section>

        {/* Departments Grid */}
        <section className="py-20 px-4 bg-background">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-accent font-semibold text-sm">FEATURED DEPARTMENTS</span>
              <h2 className="font-serif text-4xl font-bold text-foreground mt-2">Explore Our Offerings</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {departments.map((dept, i) => {
                const Icon = dept.icon
                return (
                  <Card key={i} className="border-border hover:border-accent hover:shadow-xl transition-all group">
                    <CardContent className="p-8">
                      <div className="flex items-start justify-between gap-4 mb-4">
                        <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-accent/10 transition-colors">
                          <Icon size={28} className="text-primary group-hover:text-accent transition-colors" />
                        </div>
                        <Badge variant="outline" className="whitespace-nowrap">{dept.faculty} Faculty</Badge>
                      </div>

                      <h3 className="font-serif text-2xl font-bold text-foreground mb-3">
                        {dept.name}
                      </h3>

                      <p className="text-muted-foreground leading-relaxed mb-6">
                        {dept.description}
                      </p>

                      <div className="flex items-center justify-between pt-6 border-t border-border">
                        <div className="flex items-center gap-6">
                          <div>
                            <p className="text-2xl font-bold text-primary">{dept.students}</p>
                            <p className="text-muted-foreground text-xs">Active Students</p>
                          </div>
                          <div>
                            <p className="text-2xl font-bold text-accent">{dept.faculty}</p>
                            <p className="text-muted-foreground text-xs">Faculty</p>
                          </div>
                        </div>
                        <Button asChild variant="outline" size="sm" className="border-primary text-primary hover:bg-primary hover:text-white">
                          <a href="/admissions#courses">Learn More</a>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </section>

        {/* Research Initiatives */}
        <section className="py-20 px-4 bg-secondary">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-accent font-semibold text-sm">RESEARCH & INNOVATION</span>
              <h2 className="font-serif text-4xl font-bold text-foreground mt-2">Research Centers</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  name: 'Advanced Materials Research Center',
                  focus: 'Nanotechnology & Materials Science',
                  projects: '25+'
                },
                {
                  name: 'Center for Computational Science',
                  focus: 'AI, Machine Learning & Data Science',
                  projects: '18+'
                },
                {
                  name: 'Environmental Studies Institute',
                  focus: 'Climate & Sustainability Research',
                  projects: '20+'
                },
                {
                  name: 'Social Research Institute',
                  focus: 'Community Studies & Development',
                  projects: '15+'
                },
                {
                  name: 'Biotechnology Research Center',
                  focus: 'Life Sciences & Genetics',
                  projects: '22+'
                },
                {
                  name: 'Cultural Heritage Center',
                  focus: 'History, Archaeology & Conservation',
                  projects: '12+'
                }
              ].map((center, i) => (
                <Card key={i} className="border-border hover:border-accent hover:shadow-lg transition-all">
                  <CardContent className="p-6">
                    <h3 className="font-serif font-bold text-lg text-foreground mb-2">{center.name}</h3>
                    <p className="text-accent text-sm font-semibold mb-3">{center.focus}</p>
                    <p className="text-muted-foreground text-sm mb-4">
                      {center.projects} Active Research Projects
                    </p>
                    <Button asChild size="sm" variant="outline" className="w-full">
                      <a href="#">Explore Research</a>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="py-20 px-4 bg-background">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-6">
              Interested in a Specific Department?
            </h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
              Contact us for detailed information about departmental programs, faculty, and research opportunities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
                <a href="/contact">Contact Department</a>
              </Button>
              <Button asChild className="bg-primary hover:bg-primary/90">
                <a href="/admissions">Apply Now</a>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
