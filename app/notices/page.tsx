'use client'

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Calendar, FileDown, Clock, Tag } from 'lucide-react'
import { useState } from 'react'

export default function Notices() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState('')

  const notices = [
    {
      id: 1,
      title: 'Admissions Open for 2024-25 Academic Year',
      category: 'Admissions',
      date: 'April 15, 2024',
      excerpt: 'Applications are now open for undergraduate and postgraduate programs. Last date to apply: June 30, 2024.',
      content: 'Full details about admissions process...',
      pdf: 'admissions-2024.pdf'
    },
    {
      id: 2,
      title: 'Academic Calendar 2024-25',
      category: 'Academic',
      date: 'April 10, 2024',
      excerpt: 'The academic calendar for 2024-25 has been released. Semester starts from July 15, 2024.',
      content: 'Full academic calendar...',
      pdf: 'academic-calendar-2024-25.pdf'
    },
    {
      id: 3,
      title: 'Result Declaration - End Semester Exams March 2024',
      category: 'Results',
      date: 'April 5, 2024',
      excerpt: 'Results of End Semester Examinations conducted in March 2024 have been declared.',
      content: 'View results here...',
      pdf: 'results-march-2024.pdf'
    },
    {
      id: 4,
      title: 'Summer Internship Program 2024',
      category: 'Opportunities',
      date: 'March 28, 2024',
      excerpt: 'Apply now for our summer internship program. Limited seats available. Deadline: May 15, 2024.',
      content: 'Internship details and application form...',
      pdf: 'internship-program-2024.pdf'
    },
    {
      id: 5,
      title: 'Campus Placement Drive Scheduled',
      category: 'Placements',
      date: 'March 20, 2024',
      excerpt: 'Major companies visiting campus for recruitment. Career fair scheduled for April 2024.',
      content: 'List of recruiting companies...',
      pdf: 'placement-schedule.pdf'
    },
    {
      id: 6,
      title: 'New Research Center Inauguration',
      category: 'General',
      date: 'March 15, 2024',
      excerpt: 'Advanced Materials Research Center officially inaugurated with state-of-the-art facilities.',
      content: 'Details about the new center...',
      pdf: 'research-center-brochure.pdf'
    },
    {
      id: 7,
      title: 'Fee Payment Deadline Extended',
      category: 'Admissions',
      date: 'March 10, 2024',
      excerpt: 'The fee payment deadline has been extended to March 31, 2024 for all students.',
      content: 'Payment details and procedures...',
      pdf: 'fee-payment-details.pdf'
    },
    {
      id: 8,
      title: 'Annual Convocation Ceremony Dates',
      category: 'Events',
      date: 'March 5, 2024',
      excerpt: 'Annual convocation ceremony scheduled for May 25-26, 2024. Register now to attend.',
      content: 'Convocation details...',
      pdf: 'convocation-2024.pdf'
    }
  ]

  const categories = ['Admissions', 'Academic', 'Results', 'Opportunities', 'Placements', 'General', 'Events']

  const filteredNotices = notices.filter(notice => {
    const matchesCategory = !selectedCategory || notice.category === selectedCategory
    const matchesSearch = notice.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         notice.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      'Admissions': 'bg-blue-500',
      'Academic': 'bg-primary',
      'Results': 'bg-green-500',
      'Opportunities': 'bg-purple-500',
      'Placements': 'bg-indigo-500',
      'Events': 'bg-orange-500',
      'General': 'bg-gray-500'
    }
    return colors[category] || 'bg-gray-500'
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary via-primary to-primary/80 text-primary-foreground py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <h1 className="font-serif text-5xl md:text-6xl font-bold mb-4">Notices & Announcements</h1>
            <p className="text-lg text-primary-foreground/90 max-w-2xl">
              Stay updated with the latest news, announcements, and important information
            </p>
          </div>
        </section>

        {/* Search and Filter */}
        <section className="bg-secondary py-8 px-4 border-b border-border sticky top-16 z-40">
          <div className="max-w-7xl mx-auto">
            <div className="mb-6">
              <Input
                type="search"
                placeholder="Search notices..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-white"
              />
            </div>

            <div className="flex flex-wrap gap-3">
              <Button
                onClick={() => setSelectedCategory(null)}
                variant={!selectedCategory ? 'default' : 'outline'}
                className={!selectedCategory ? 'bg-accent text-accent-foreground' : ''}
              >
                All Notices
              </Button>
              {categories.map(cat => (
                <Button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  variant={selectedCategory === cat ? 'default' : 'outline'}
                  className={selectedCategory === cat ? 'bg-primary text-white' : ''}
                >
                  {cat}
                </Button>
              ))}
            </div>
          </div>
        </section>

        {/* Notices List */}
        <section className="py-12 px-4 bg-background">
          <div className="max-w-4xl mx-auto">
            {filteredNotices.length > 0 ? (
              <div className="space-y-6">
                {filteredNotices.map((notice) => (
                  <Card key={notice.id} className="border-border hover:border-accent hover:shadow-lg transition-all">
                    <CardContent className="p-8">
                      <div className="flex items-start justify-between gap-4 mb-4">
                        <Badge className={`${getCategoryColor(notice.category)} text-white whitespace-nowrap`}>
                          {notice.category}
                        </Badge>
                        <div className="flex items-center gap-2 text-muted-foreground text-sm whitespace-nowrap">
                          <Calendar size={16} />
                          <span>{notice.date}</span>
                        </div>
                      </div>

                      <h3 className="font-serif text-2xl font-bold text-foreground mb-3 leading-tight">
                        {notice.title}
                      </h3>

                      <p className="text-muted-foreground leading-relaxed mb-6">
                        {notice.excerpt}
                      </p>

                      <div className="flex items-center justify-between pt-6 border-t border-border">
                        <Button asChild variant="outline" size="sm" className="gap-2 border-primary text-primary hover:bg-primary hover:text-white">
                          <a href={`#notice-${notice.id}`}>
                            <FileDown size={16} />
                            Download PDF
                          </a>
                        </Button>
                        <Button asChild variant="ghost" size="sm" className="text-accent hover:text-accent/80">
                          <a href={`#notice-${notice.id}`}>Read Full Notice →</a>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <Card className="border-border">
                <CardContent className="p-12 text-center">
                  <Clock size={48} className="mx-auto text-muted-foreground mb-4 opacity-50" />
                  <p className="text-foreground font-semibold text-lg mb-2">No Notices Found</p>
                  <p className="text-muted-foreground">Try adjusting your search or filter criteria</p>
                </CardContent>
              </Card>
            )}
          </div>
        </section>

        {/* Subscribe CTA */}
        <section className="py-16 px-4 bg-accent/10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
              Never Miss an Update
            </h2>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Subscribe to email notifications to get instant alerts about admissions, results, and important announcements.
            </p>
            <div className="flex gap-3 max-w-md mx-auto">
              <Input type="email" placeholder="Enter your email" className="bg-white" />
              <Button className="bg-accent text-accent-foreground hover:bg-accent/90 whitespace-nowrap">
                Subscribe
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
