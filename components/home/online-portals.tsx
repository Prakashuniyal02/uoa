import Link from 'next/link'
import { Globe, Mail, FileText, Users, Award, Heart } from 'lucide-react'

export function OnlinePortalsSection() {
  const portals = [
    {
      icon: Globe,
      title: 'Admission Web',
      description: 'Online admission portal for new students',
      href: '#',
      color: 'text-blue-600'
    },
    {
      icon: Mail,
      title: 'Mail UoA',
      description: 'University email services',
      href: '#',
      color: 'text-red-600'
    },
    {
      icon: FileText,
      title: 'E-Office',
      description: 'Digital office management system',
      href: '#',
      color: 'text-green-600'
    },
    {
      icon: Users,
      title: 'Samarth Portal',
      description: 'Student information system',
      href: '#',
      color: 'text-purple-600'
    },
    {
      icon: Award,
      title: 'Corporate Social Responsibility (CSR)',
      description: 'CSR initiatives and programs',
      href: '#',
      color: 'text-orange-600'
    },
    {
      icon: Heart,
      title: 'Endowment Scholarship',
      description: 'Scholarship opportunities for students',
      href: '#',
      color: 'text-pink-600'
    }
  ]

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="w-full">
        <div className="mb-12">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-2">
            Online Portal
          </h2>
          <p className="text-muted-foreground">Access university services and portals online</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {portals.map((portal, i) => {
            const Icon = portal.icon
            return (
              <Link key={i} href={portal.href}>
                <div className="bg-white rounded-xl border border-border p-6 hover:shadow-lg hover:border-accent transition-all cursor-pointer h-full">
                  <div className={`${portal.color} mb-4 inline-block p-3 bg-white rounded-lg border-2`} style={{ borderColor: 'currentColor' }}>
                    <Icon size={28} className={portal.color} />
                  </div>
                  <h3 className="font-serif font-bold text-foreground text-lg mb-2">
                    {portal.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {portal.description}
                  </p>
                  <div className="mt-4 text-accent font-semibold text-sm hover:translate-x-1 transition-transform inline-block">
                    Access →
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
