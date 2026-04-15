'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import { Menu, X, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)

  const toggleMenu = () => setIsOpen(!isOpen)
  const toggleDropdown = (name: string) => {
    setOpenDropdown(openDropdown === name ? null : name)
  }

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        {/* Top announcement bar */}
        <div className="bg-primary text-primary-foreground py-2 px-4 text-center text-sm hidden md:block">
          <p>Admissions Open: Apply Now for 2024-25 | <a href="#" className="underline font-semibold">View Details</a></p>
        </div>

        {/* Main navbar */}
        <nav className="flex items-center justify-between h-16 md:h-24">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <Image 
              src="/logo.png" 
              alt="University of Allahabad Logo" 
              width={200}
              height={80}
              priority
              className="h-12 md:h-16 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            <Link href="/" className="text-foreground hover:text-primary transition-colors font-medium">
              Home
            </Link>

            <div className="relative group">
              <button className="flex items-center gap-2 text-foreground hover:text-primary transition-colors font-medium">
                About <ChevronDown size={16} />
              </button>
              <div className="absolute left-0 mt-0 w-48 bg-white border border-border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2">
                <Link href="/about" className="block px-4 py-2 hover:bg-secondary text-foreground hover:text-primary">
                  About University
                </Link>
                <Link href="/about#leadership" className="block px-4 py-2 hover:bg-secondary text-foreground hover:text-primary">
                  Leadership
                </Link>
                <Link href="/about#history" className="block px-4 py-2 hover:bg-secondary text-foreground hover:text-primary">
                  History & Vision
                </Link>
              </div>
            </div>

            <div className="relative group">
              <button className="flex items-center gap-2 text-foreground hover:text-primary transition-colors font-medium">
                Academics <ChevronDown size={16} />
              </button>
              <div className="absolute left-0 mt-0 w-48 bg-white border border-border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2">
                <Link href="/admissions" className="block px-4 py-2 hover:bg-secondary text-foreground hover:text-primary">
                  Admissions
                </Link>
                <Link href="/departments" className="block px-4 py-2 hover:bg-secondary text-foreground hover:text-primary">
                  Departments
                </Link>
                <Link href="/admissions#courses" className="block px-4 py-2 hover:bg-secondary text-foreground hover:text-primary">
                  Courses
                </Link>
              </div>
            </div>

            <Link href="/notices" className="text-foreground hover:text-primary transition-colors font-medium">
              Notices
            </Link>

            <Link href="/results" className="text-foreground hover:text-primary transition-colors font-medium">
              Results
            </Link>

            <Link href="/contact" className="text-foreground hover:text-primary transition-colors font-medium">
              Contact
            </Link>
          </div>

          {/* CTA and Menu Button */}
          <div className="flex items-center gap-4">
            <Button asChild className="hidden md:flex bg-accent hover:bg-accent/90 text-accent-foreground">
              <Link href="/admissions">Apply Now</Link>
            </Button>

            {/* Mobile menu toggle */}
            <button
              onClick={toggleMenu}
              className="lg:hidden p-2 hover:bg-secondary rounded-lg transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden pb-4 border-t border-border">
            <div className="flex flex-col gap-2 pt-4">
              <Link href="/" className="px-4 py-2 text-foreground hover:bg-secondary rounded transition-colors">
                Home
              </Link>

              <div>
                <button
                  onClick={() => toggleDropdown('about')}
                  className="w-full text-left px-4 py-2 text-foreground hover:bg-secondary rounded transition-colors flex items-center justify-between"
                >
                  About <ChevronDown size={16} className={`transition-transform ${openDropdown === 'about' ? 'rotate-180' : ''}`} />
                </button>
                {openDropdown === 'about' && (
                  <div className="bg-secondary rounded ml-4 mt-1">
                    <Link href="/about" className="block px-4 py-2 text-foreground hover:text-primary">
                      About University
                    </Link>
                    <Link href="/about#leadership" className="block px-4 py-2 text-foreground hover:text-primary">
                      Leadership
                    </Link>
                    <Link href="/about#history" className="block px-4 py-2 text-foreground hover:text-primary">
                      History & Vision
                    </Link>
                  </div>
                )}
              </div>

              <div>
                <button
                  onClick={() => toggleDropdown('academics')}
                  className="w-full text-left px-4 py-2 text-foreground hover:bg-secondary rounded transition-colors flex items-center justify-between"
                >
                  Academics <ChevronDown size={16} className={`transition-transform ${openDropdown === 'academics' ? 'rotate-180' : ''}`} />
                </button>
                {openDropdown === 'academics' && (
                  <div className="bg-secondary rounded ml-4 mt-1">
                    <Link href="/admissions" className="block px-4 py-2 text-foreground hover:text-primary">
                      Admissions
                    </Link>
                    <Link href="/departments" className="block px-4 py-2 text-foreground hover:text-primary">
                      Departments
                    </Link>
                    <Link href="/admissions#courses" className="block px-4 py-2 text-foreground hover:text-primary">
                      Courses
                    </Link>
                  </div>
                )}
              </div>

              <Link href="/notices" className="px-4 py-2 text-foreground hover:bg-secondary rounded transition-colors">
                Notices
              </Link>

              <Link href="/results" className="px-4 py-2 text-foreground hover:bg-secondary rounded transition-colors">
                Results
              </Link>

              <Link href="/contact" className="px-4 py-2 text-foreground hover:bg-secondary rounded transition-colors">
                Contact
              </Link>

              <Button asChild className="mx-4 mt-4 w-auto bg-accent hover:bg-accent/90 text-accent-foreground">
                <Link href="/admissions">Apply Now</Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
