import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Calendar, ArrowRight, Newspaper, Clock, MapPin } from 'lucide-react'

export function NewsEventsSection() {
  const news = [
    {
      title: 'Admissions Open for 2024-25 Academic Year',
      category: 'Admissions',
      date: 'April 2024',
      excerpt: 'Registration for undergraduate and postgraduate programs is now open. Apply before the deadline to secure your spot.'
    },
    {
      title: 'New Research Center Inaugurated',
      category: 'Research',
      date: 'March 2024',
      excerpt: 'The Advanced Materials Research Center was officially inaugurated with state-of-the-art facilities for groundbreaking research.'
    },
    {
      title: 'Student Achievement: National Scholarship Winners',
      category: 'Achievement',
      date: 'February 2024',
      excerpt: 'Congratulations to our students who have won prestigious national scholarships. Their dedication is an inspiration.'
    },
    {
      title: 'Annual Convocation Ceremony Scheduled',
      category: 'Events',
      date: 'May 2024',
      excerpt: 'Join us for the annual convocation where we celebrate the achievements of our graduating students and faculty.'
    }
  ]

  const events = [
    {
      title: 'Annual Science Fair',
      date: 'May 15, 2024',
      location: 'Main Campus'
    },
    {
      title: 'Research Symposium 2024',
      date: 'May 22-24, 2024',
      location: 'Convention Center'
    },
    {
      title: 'Alumni Meet & Networking',
      date: 'June 2, 2024',
      location: 'Heritage Hall'
    },
    {
      title: 'Orientation for New Students',
      date: 'July 10-12, 2024',
      location: 'Campus Grounds'
    }
  ]

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      'Admissions': 'bg-accent',
      'Research': 'bg-primary',
      'Achievement': 'bg-green-500',
      'Events': 'bg-blue-500'
    }
    return colors[category] || 'bg-muted'
  }

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-secondary via-background to-secondary">
      <div className="w-full max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Newspaper className="text-accent" size={32} />
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
              Latest News & Events
            </h2>
          </div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Stay updated with the latest announcements, news, and upcoming events at our university
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* News */}
          <div>
            <div className="mb-8 flex items-center gap-3">
              <div className="h-1 w-12 bg-accent rounded-full"></div>
              <h3 className="font-serif text-3xl font-bold text-foreground">Latest News</h3>
            </div>

            <div className="space-y-5">
              {news.map((item, i) => (
                <Card key={i} className="group relative overflow-hidden border-2 border-border hover:border-accent hover:shadow-xl transition-all duration-300 bg-white">
                  {/* Hover background effect */}
                  <div className="absolute top-0 left-0 w-1 h-full bg-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  <CardContent className="p-6 relative z-10">
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <Badge className={`${getCategoryColor(item.category)} text-white text-xs`}>
                        {item.category}
                      </Badge>
                      <span className="text-xs text-muted-foreground whitespace-nowrap flex items-center gap-1">
                        <Clock size={12} />
                        {item.date}
                      </span>
                    </div>
                    <h3 className="font-serif font-bold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground text-sm line-clamp-2 mb-4">
                      {item.excerpt}
                    </p>
                    <Link href="/notices" className="text-accent text-sm font-semibold hover:gap-2 flex items-center gap-1 group/link">
                      Read More <ArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Link href="/notices" className="text-accent font-semibold hover:underline mt-6 inline-flex items-center gap-2">
              View All News <ArrowRight size={16} />
            </Link>
          </div>

          {/* Events */}
          <div>
            <div className="mb-8 flex items-center gap-3">
              <div className="h-1 w-12 bg-accent rounded-full"></div>
              <h3 className="font-serif text-3xl font-bold text-foreground">Upcoming Events</h3>
            </div>

            <div className="space-y-5">
              {events.map((event, i) => (
                <div key={i} className="group relative p-6 bg-white rounded-xl border-2 border-border hover:border-accent hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden">
                  {/* Gradient background on hover */}
                  <div className="absolute inset-0 bg-gradient-to-r from-accent/5 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  <div className="relative z-10">
                    <h3 className="font-serif font-bold text-lg text-foreground mb-4 group-hover:text-primary transition-colors">
                      {event.title}
                    </h3>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                        <div className="p-2 bg-accent/10 rounded-lg group-hover:bg-accent/20 transition-colors">
                          <Calendar size={16} className="text-accent" />
                        </div>
                        <span className="font-medium">{event.date}</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                        <div className="p-2 bg-accent/10 rounded-lg group-hover:bg-accent/20 transition-colors">
                          <MapPin size={16} className="text-accent" />
                        </div>
                        <span className="font-medium">{event.location}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 p-6 bg-gradient-to-br from-accent/10 via-primary/5 to-accent/5 border-2 border-accent/30 rounded-xl hover:border-accent transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-accent rounded-lg text-white mt-1">
                  <Calendar size={20} />
                </div>
                <div className="flex-1">
                  <p className="text-foreground font-serif font-bold text-lg mb-2">Don&apos;t miss any event!</p>
                  <p className="text-muted-foreground text-sm mb-4">
                    Subscribe to our calendar and get notified about all upcoming university events, seminars, and important dates.
                  </p>
                  <button className="text-accent font-semibold hover:gap-2 inline-flex items-center gap-1 group/btn">
                    Subscribe to Calendar 
                    <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
