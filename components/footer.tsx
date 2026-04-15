import Link from 'next/link'
import Image from 'next/image'
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Newsletter Section */}
      <div className="bg-primary/90 py-12 px-4 sm:px-6 lg:px-8">
        <div className="w-full">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-serif text-2xl font-bold mb-2">Stay Updated</h3>
              <p className="text-primary-foreground/80">Subscribe to our newsletter for latest news and announcements</p>
            </div>
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder="Enter your email"
                className="bg-white text-foreground flex-1"
              />
              <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="w-full px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-12">
          {/* About */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4 p-2 bg-white rounded-lg w-fit">
              <Image 
                src="/logo.png" 
                alt="University of Allahabad Logo" 
                width={140}
                height={60}
                className="h-14 w-auto object-contain"
              />
            </Link>
            <p className="text-primary-foreground/80 text-sm">
              A premier institution of higher learning dedicated to academic excellence and research
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="hover:text-accent transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-accent transition-colors">About</Link></li>
              <li><Link href="/admissions" className="hover:text-accent transition-colors">Admissions</Link></li>
              <li><Link href="/departments" className="hover:text-accent transition-colors">Departments</Link></li>
            </ul>
          </div>

          {/* Academic */}
          <div>
            <h4 className="font-serif font-bold mb-4">Academic</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/notices" className="hover:text-accent transition-colors">Notices</Link></li>
              <li><Link href="/results" className="hover:text-accent transition-colors">Results</Link></li>
              <li><Link href="/admissions#courses" className="hover:text-accent transition-colors">Courses</Link></li>
              <li><Link href="#" className="hover:text-accent transition-colors">Examinations</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-serif font-bold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="hover:text-accent transition-colors">Library</Link></li>
              <li><Link href="#" className="hover:text-accent transition-colors">Alumni</Link></li>
              <li><Link href="#" className="hover:text-accent transition-colors">Careers</Link></li>
              <li><Link href="#" className="hover:text-accent transition-colors">FAQ</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif font-bold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin size={16} className="flex-shrink-0 mt-1" />
                <span>Allahabad, Uttar Pradesh 211002, India</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} />
                <span>+91 (532) 2460-XXX</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} />
                <span>info@allduniv.ac.in</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Social Links */}
        <div className="border-t border-primary-foreground/20 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <a href="#" className="p-2 bg-primary-foreground/10 rounded-lg hover:bg-accent hover:text-primary transition-colors">
              <Facebook size={20} />
            </a>
            <a href="#" className="p-2 bg-primary-foreground/10 rounded-lg hover:bg-accent hover:text-primary transition-colors">
              <Twitter size={20} />
            </a>
            <a href="#" className="p-2 bg-primary-foreground/10 rounded-lg hover:bg-accent hover:text-primary transition-colors">
              <Linkedin size={20} />
            </a>
            <a href="#" className="p-2 bg-primary-foreground/10 rounded-lg hover:bg-accent hover:text-primary transition-colors">
              <Instagram size={20} />
            </a>
          </div>

          <div className="text-center md:text-right text-sm">
            <p className="text-primary-foreground/80">
              &copy; 2024 University of Allahabad. All rights reserved.
            </p>
            <div className="flex gap-4 justify-center md:justify-end mt-2 text-primary-foreground/80">
              <Link href="#" className="hover:text-accent transition-colors">Privacy Policy</Link>
              <Link href="#" className="hover:text-accent transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
