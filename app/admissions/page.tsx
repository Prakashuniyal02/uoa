import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Check, FileText, CheckCircle } from 'lucide-react'

export default function Admissions() {
  const steps = [
    {
      step: '01',
      title: 'Eligibility Check',
      description: 'Verify you meet the minimum educational and academic requirements for your desired program'
    },
    {
      step: '02',
      title: 'Apply Online',
      description: 'Complete the online application form with personal and academic information'
    },
    {
      step: '03',
      title: 'Submit Documents',
      description: 'Upload all required documents including educational certificates and identity proof'
    },
    {
      step: '04',
      title: 'Entrance Exam',
      description: 'Take the relevant entrance examination (if applicable for your program)'
    },
    {
      step: '05',
      title: 'Merit List',
      description: 'Wait for the merit list publication based on exam performance and eligibility'
    },
    {
      step: '06',
      title: 'Counseling & Admission',
      description: 'Attend counseling session and complete admission formalities'
    }
  ]

  const courses = [
    { name: 'B.A. in Liberal Arts', level: 'Undergraduate', duration: '3 years' },
    { name: 'B.Sc. in Physics', level: 'Undergraduate', duration: '3 years' },
    { name: 'B.Sc. in Chemistry', level: 'Undergraduate', duration: '3 years' },
    { name: 'B.Tech in Computer Science', level: 'Undergraduate', duration: '4 years' },
    { name: 'B.Tech in Mechanical Engineering', level: 'Undergraduate', duration: '4 years' },
    { name: 'B.B.A. in Business Management', level: 'Undergraduate', duration: '3 years' },
    { name: 'M.A. in English', level: 'Postgraduate', duration: '2 years' },
    { name: 'M.Sc. in Physics', level: 'Postgraduate', duration: '2 years' },
    { name: 'M.Tech in Software Engineering', level: 'Postgraduate', duration: '2 years' },
    { name: 'M.B.A. in Business Administration', level: 'Postgraduate', duration: '2 years' },
    { name: 'Ph.D. in Physics', level: 'Doctoral', duration: '3-5 years' },
    { name: 'Ph.D. in Chemistry', level: 'Doctoral', duration: '3-5 years' }
  ]

  const requirements = [
    'High school diploma or equivalent',
    'Minimum aggregate score of 50% (general) / 45% (reserved)',
    'Valid entrance exam score (if applicable)',
    'Identity proof and address verification',
    'Educational certificates from recognized boards',
    'Character certificate from previous institution'
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary via-primary to-primary/80 text-primary-foreground py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <h1 className="font-serif text-5xl md:text-6xl font-bold mb-4">Admissions 2024-25</h1>
            <p className="text-lg text-primary-foreground/90 max-w-2xl">
              Join our prestigious institution and begin your journey towards excellence
            </p>
          </div>
        </section>

        {/* Quick Stats */}
        <section className="bg-accent/10 py-8 px-4 border-b border-accent/20">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <p className="font-serif text-3xl font-bold text-foreground">1500+</p>
                <p className="text-muted-foreground text-sm">Seats Available</p>
              </div>
              <div className="text-center">
                <p className="font-serif text-3xl font-bold text-foreground">150+</p>
                <p className="text-muted-foreground text-sm">Programs</p>
              </div>
              <div className="text-center">
                <p className="font-serif text-3xl font-bold text-foreground">May 15</p>
                <p className="text-muted-foreground text-sm">Application Opens</p>
              </div>
              <div className="text-center">
                <p className="font-serif text-3xl font-bold text-foreground">June 30</p>
                <p className="text-muted-foreground text-sm">Application Closes</p>
              </div>
            </div>
          </div>
        </section>

        {/* Admission Process */}
        <section className="py-20 px-4 bg-background">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-accent font-semibold text-sm">HOW TO APPLY</span>
              <h2 className="font-serif text-4xl font-bold text-foreground mt-2">Admission Process</h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {steps.map((item, i) => (
                <Card key={i} className="border-border hover:border-accent hover:shadow-lg transition-all">
                  <CardContent className="p-6">
                    <div className="text-5xl font-serif font-bold text-accent/30 mb-4">{item.step}</div>
                    <h3 className="font-serif font-bold text-lg text-foreground mb-2">{item.title}</h3>
                    <p className="text-muted-foreground text-sm">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center">
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                Start Your Application
              </Button>
            </div>
          </div>
        </section>

        {/* Eligibility Criteria */}
        <section className="py-20 px-4 bg-secondary">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <span className="text-accent font-semibold text-sm">REQUIREMENTS</span>
                <h2 className="font-serif text-4xl font-bold text-foreground mt-2 mb-8">
                  Eligibility Criteria
                </h2>
                <ul className="space-y-4">
                  {requirements.map((req, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle size={20} className="text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-foreground">{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Card className="border-border bg-background">
                <CardContent className="p-8">
                  <Badge className="bg-primary text-white mb-4">IMPORTANT DATES</Badge>
                  <ul className="space-y-4">
                    <li className="border-b border-border pb-3">
                      <p className="font-semibold text-foreground">Application Opens</p>
                      <p className="text-muted-foreground text-sm">May 15, 2024</p>
                    </li>
                    <li className="border-b border-border pb-3">
                      <p className="font-semibold text-foreground">Last Date to Apply</p>
                      <p className="text-muted-foreground text-sm">June 30, 2024</p>
                    </li>
                    <li className="border-b border-border pb-3">
                      <p className="font-semibold text-foreground">Entrance Exam Date</p>
                      <p className="text-muted-foreground text-sm">July 20-25, 2024</p>
                    </li>
                    <li className="border-b border-border pb-3">
                      <p className="font-semibold text-foreground">Merit List Released</p>
                      <p className="text-muted-foreground text-sm">August 5, 2024</p>
                    </li>
                    <li>
                      <p className="font-semibold text-foreground">Counseling Round</p>
                      <p className="text-muted-foreground text-sm">August 10-20, 2024</p>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Featured Courses */}
        <section id="courses" className="py-20 px-4 bg-background">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-accent font-semibold text-sm">AVAILABLE PROGRAMS</span>
              <h2 className="font-serif text-4xl font-bold text-foreground mt-2 mb-4">Featured Courses</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Choose from our comprehensive range of undergraduate, postgraduate, and doctoral programs
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {courses.map((course, i) => (
                <Card key={i} className="border-border hover:border-accent hover:shadow-lg transition-all">
                  <CardContent className="p-6">
                    <Badge className="mb-3" variant="outline">
                      {course.level}
                    </Badge>
                    <h3 className="font-serif font-bold text-lg text-foreground mb-2">{course.name}</h3>
                    <p className="text-muted-foreground text-sm">Duration: {course.duration}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-20 px-4 bg-secondary">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-6">Still Have Questions?</h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
              Our admissions team is here to help. Reach out to us for any queries about programs, eligibility, or the application process.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
                <a href="/contact">Contact Admissions</a>
              </Button>
              <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                <a href="#">Download Brochure</a>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
