'use client'

import Image from 'next/image'

const LEADERSHIP = [
  {
    name: 'Smt. Droupadi Murmu',
    role: 'Visitor',
    title: 'President of India',
    image: '/leader-1.jpg',
  },
  {
    name: 'Smt. Anandiben Patel',
    role: 'Chief Rector',
    title: 'Governor of Uttar Pradesh',
    image: '/leader-2.png',
  },
  {
    name: 'Shri Ashish Kumar Chauhan',
    role: 'Chancellor',
    title: 'Chancellor (University of Allahabad)',
    image: '/leader-3.png',
  },
  {
    name: 'Prof. Sangita Srivastava',
    role: 'Vice-Chancellor',
    title: 'Vice-Chancellor (University of Allahabad)',
    image: '/leader-4.jpg',
  },
]

export function LeadershipSection() {
  return (
    <section className="py-16 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl font-bold text-foreground">
            Leadership
          </h2>
          <p className="text-muted-foreground mt-2">
            Institutional Leadership and Governance
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {LEADERSHIP.map((leader, idx) => (
            <div key={idx} className="flex flex-col">
              {/* Image Card */}
              <div className="relative h-64 rounded-xl overflow-hidden mb-4 shadow-lg hover:shadow-xl transition-shadow">
                <Image
                  src={leader.image}
                  alt={leader.name}
                  fill
                  className="object-cover"
                />
                {/* Gradient Overlay with Role */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-4">
                  <div>
                    <p className="text-white font-serif text-xl font-bold">
                      {leader.role}
                    </p>
                  </div>
                </div>
              </div>

              {/* Info */}
              <div>
                <h3 className="font-serif text-lg font-bold text-foreground">
                  {leader.name}
                </h3>
                <p className="text-accent font-semibold text-sm uppercase tracking-wide">
                  {leader.title}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
