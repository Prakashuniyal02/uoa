'use client'

import { MapPin, Navigation, Phone, Mail, Clock } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

export function MapSection() {
  return (
    <section className="w-full py-16 bg-secondary/50">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
            Find Us Here
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Visit our historic campus in the heart of Allahabad. Experience 150+ years of academic excellence.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Map Container */}
          <div className="lg:col-span-2">
            <Card className="overflow-hidden border-2 border-border shadow-lg">
              <CardContent className="p-0">
                <div className="relative w-full h-96 lg:h-[500px] bg-muted">
                  {/* Embedded Google Map */}
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14457.31729943788!2d81.8358!3d25.4477!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3984725c1c1c1c1c%3A0x1c1c1c1c1c1c1c1c!2sUniversity%20of%20Allahabad!5e0!3m2!1sen!2sin!4v1234567890"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full"
                    title="University of Allahabad Location Map"
                  />
                  
                  {/* Map Overlay Badge */}
                  <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-lg shadow-md">
                    <div className="flex items-center gap-2">
                      <MapPin className="text-primary" size={20} />
                      <span className="font-semibold text-sm">University of Allahabad</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contact Information */}
          <div className="space-y-6">
            <Card className="border-2 border-border shadow-lg">
              <CardContent className="p-6">
                <h3 className="font-serif text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                  <MapPin className="text-primary" size={24} />
                  Campus Location
                </h3>
                
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="text-primary flex-shrink-0 mt-1" size={18} />
                    <div>
                      <p className="font-medium text-foreground">Address</p>
                      <p className="text-sm text-muted-foreground">
                        University of Allahabad<br />
                        Senate House Campus<br />
                        Allahabad, Uttar Pradesh<br />
                        Pin: 211002, India
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Navigation className="text-primary flex-shrink-0" size={18} />
                    <div>
                      <p className="font-medium text-foreground">Coordinates</p>
                      <p className="text-sm text-muted-foreground">
                        25.4477° N, 81.8358° E
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Phone className="text-primary flex-shrink-0" size={18} />
                    <div>
                      <p className="font-medium text-foreground">Phone</p>
                      <p className="text-sm text-muted-foreground">
                        +91 (532) 2460-XXX
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Mail className="text-primary flex-shrink-0" size={18} />
                    <div>
                      <p className="font-medium text-foreground">Email</p>
                      <p className="text-sm text-muted-foreground">
                        info@allduniv.ac.in
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Clock className="text-primary flex-shrink-0" size={18} />
                    <div>
                      <p className="font-medium text-foreground">Office Hours</p>
                      <p className="text-sm text-muted-foreground">
                        Monday - Saturday: 9:00 AM - 5:00 PM<br />
                        Sunday: Closed
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

                      </div>
        </div>
      </div>
    </section>
  )
}
