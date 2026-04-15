'use client'

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react'
import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Mock submission
    setSubmitted(true)
    setTimeout(() => {
      setFormData({ name: '', email: '', subject: '', message: '' })
      setSubmitted(false)
    }, 3000)
  }

  const departments = [
    {
      name: 'Admissions Office',
      email: 'admissions@allduniv.ac.in',
      phone: '+91 (532) 2460-XXX',
      hours: 'Mon-Fri, 9:00 AM - 5:00 PM'
    },
    {
      name: 'Academic Office',
      email: 'academic@allduniv.ac.in',
      phone: '+91 (532) 2460-XXX',
      hours: 'Mon-Fri, 10:00 AM - 4:00 PM'
    },
    {
      name: 'Student Services',
      email: 'students@allduniv.ac.in',
      phone: '+91 (532) 2460-XXX',
      hours: 'Mon-Fri, 9:00 AM - 6:00 PM'
    },
    {
      name: 'Examination Cell',
      email: 'exams@allduniv.ac.in',
      phone: '+91 (532) 2460-XXX',
      hours: 'Mon-Fri, 10:00 AM - 3:00 PM'
    }
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary via-primary to-primary/80 text-primary-foreground py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <h1 className="font-serif text-5xl md:text-6xl font-bold mb-4">Contact Us</h1>
            <p className="text-lg text-primary-foreground/90 max-w-2xl">
              Get in touch with us for any queries or assistance
            </p>
          </div>
        </section>

        {/* Main Contact Section */}
        <section className="py-20 px-4 bg-background">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div>
                <h2 className="font-serif text-3xl font-bold text-foreground mb-8">Send us a Message</h2>

                {submitted && (
                  <div className="mb-6 p-4 bg-green-100 border border-green-200 rounded-lg text-green-700">
                    <p className="font-semibold">Thank you for your message!</p>
                    <p className="text-sm">We&apos;ll get back to you within 24 hours.</p>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Full Name</label>
                    <Input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      required
                      className="bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Email Address</label>
                    <Input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your.email@example.com"
                      required
                      className="bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Subject</label>
                    <Input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="What is this about?"
                      required
                      className="bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Message</label>
                    <Textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Please provide details about your query..."
                      rows={6}
                      required
                      className="bg-white resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-primary hover:bg-primary/90 text-white gap-2"
                  >
                    <Send size={18} />
                    Send Message
                  </Button>
                </form>
              </div>

              {/* Contact Information */}
              <div>
                <h2 className="font-serif text-3xl font-bold text-foreground mb-8">Contact Information</h2>

                {/* Main Contact */}
                <Card className="border-border mb-8">
                  <CardContent className="p-8">
                    <div className="space-y-6">
                      <div className="flex gap-4">
                        <MapPin className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                        <div>
                          <h4 className="font-semibold text-foreground mb-1">Physical Address</h4>
                          <p className="text-muted-foreground">
                            University of Allahabad<br />
                            Allahabad<br />
                            Uttar Pradesh 211002<br />
                            India
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4">
                        <Phone className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                        <div>
                          <h4 className="font-semibold text-foreground mb-1">Phone</h4>
                          <p className="text-muted-foreground">
                            Main: +91 (532) 2460-7777<br />
                            Toll Free: 1800-XXX-XXXX<br />
                            Emergency: +91 (532) 2460-9999
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4">
                        <Mail className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                        <div>
                          <h4 className="font-semibold text-foreground mb-1">Email</h4>
                          <p className="text-muted-foreground">
                            General: info@allduniv.ac.in<br />
                            Support: support@allduniv.ac.in
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Office Hours */}
                <Card className="border-border">
                  <CardContent className="p-8">
                    <div className="flex gap-4 mb-4">
                      <Clock className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                      <h4 className="font-semibold text-foreground">Office Hours</h4>
                    </div>
                    <ul className="space-y-2 text-muted-foreground text-sm ml-10">
                      <li>Monday - Friday: 9:00 AM - 6:00 PM</li>
                      <li>Saturday: 10:00 AM - 2:00 PM</li>
                      <li>Sunday: Closed</li>
                      <li className="text-xs italic mt-4">Public holidays: Closed</li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Department Contacts */}
        <section className="py-20 px-4 bg-secondary">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <span className="text-accent font-semibold text-sm">DEPARTMENT CONTACTS</span>
              <h2 className="font-serif text-4xl font-bold text-foreground mt-2">Reach Out to Departments</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {departments.map((dept, i) => (
                <Card key={i} className="border-border hover:border-accent hover:shadow-lg transition-all">
                  <CardContent className="p-6">
                    <h3 className="font-serif font-bold text-lg text-foreground mb-4">{dept.name}</h3>

                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <Mail size={18} className="text-accent flex-shrink-0 mt-0.5" />
                        <a href={`mailto:${dept.email}`} className="text-primary hover:underline">
                          {dept.email}
                        </a>
                      </div>

                      <div className="flex items-start gap-3">
                        <Phone size={18} className="text-accent flex-shrink-0 mt-0.5" />
                        <a href={`tel:${dept.phone}`} className="text-primary hover:underline">
                          {dept.phone}
                        </a>
                      </div>

                      <div className="flex items-start gap-3">
                        <Clock size={18} className="text-accent flex-shrink-0 mt-0.5" />
                        <span className="text-muted-foreground text-sm">{dept.hours}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="py-20 px-4 bg-background">
          <div className="max-w-7xl mx-auto">
            <h2 className="font-serif text-3xl font-bold text-foreground mb-8 text-center">Campus Location</h2>
            <div className="bg-muted rounded-xl overflow-hidden border border-border h-96 flex items-center justify-center">
              <div className="text-center">
                <MapPin size={48} className="mx-auto text-muted-foreground mb-4 opacity-50" />
                <p className="text-muted-foreground font-semibold">Interactive map would be displayed here</p>
                <p className="text-muted-foreground text-sm">University of Allahabad, Allahabad, UP 211002</p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 px-4 bg-secondary">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl font-bold text-foreground">Frequently Asked Questions</h2>
            </div>

            <div className="space-y-6">
              {[
                {
                  q: 'What is the best time to contact admissions?',
                  a: 'You can contact our admissions office between 9 AM and 5 PM on weekdays. We recommend calling during these hours for the quickest response.'
                },
                {
                  q: 'How long does it take to receive a response?',
                  a: 'We typically respond to emails within 24 hours during business days. For urgent matters, please call our main office directly.'
                },
                {
                  q: 'Can I visit the campus?',
                  a: 'Yes! Campus visits are encouraged. Please schedule your visit through the admissions office or website at least 2-3 days in advance.'
                },
                {
                  q: 'What documents do I need for admission inquiries?',
                  a: 'For initial inquiries, you don\'t need documents. However, for formal applications, you\'ll need educational certificates, identity proof, and other supporting documents as per our checklist.'
                }
              ].map((faq, i) => (
                <Card key={i} className="border-border">
                  <CardContent className="p-6">
                    <h4 className="font-semibold text-foreground mb-3">{faq.q}</h4>
                    <p className="text-muted-foreground">{faq.a}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
