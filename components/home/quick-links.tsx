import Link from 'next/link'
import { BookOpen, Building2, Lightbulb, Users, Calendar, FileText, Award, Briefcase, Globe, Heart, FileCheck, Phone, GraduationCap, ClipboardList, Bell, Clipboard } from 'lucide-react'
import { Clipboard as NotepadIcon } from 'lucide-react'

export function QuickLinksSection() {
  const quickLinks = [
    { icon: BookOpen, title: 'दाखिला', subtitle: 'Admissions', href: '/admissions', isNew: true },
    { icon: Building2, title: 'पीठ और विभाग', subtitle: 'Schools & Departments', href: '/departments' },
    { icon: Lightbulb, title: 'अनुसंधान और विकास', subtitle: 'Research and Development', href: '#' },
    { icon: Globe, title: 'अंतरराष्ट्रीय लब', subtitle: 'International Student', href: '#' },
    { icon: Users, title: 'दूरस्थ एवं ऑनलाइन शिक्षा केंद्र', subtitle: 'Distance And Online Education', href: '#' },
    { icon: Briefcase, title: 'कार्मिकों का कोण', subtitle: 'Staff & Faculty Corner', href: '#', isNew: true },
    
    { icon: GraduationCap, title: 'छात्र कोने', subtitle: 'Student Corner', href: '#', isNew: true },
    { icon: FileText, title: 'विद्यार्थी प्रशासन पोर्टल', subtitle: 'Student Admin Portal', href: '#' },
    { icon: Award, title: 'विद्यार्थी समरथ पोर्टल', subtitle: 'Student Samarth Portal', href: '#' },
    { icon: Calendar, title: 'शैक्षणिक कैलेंडर', subtitle: 'Academic Calendar', href: '#' },
    { icon: Clipboard, title: 'विविध शुल्क', subtitle: 'Miscellaneous Fee', href: '#' },
    { icon: FileCheck, title: 'वर्तमान छात्र ऑनलाइन भुगतान', subtitle: 'Existing Students Online Fee Payment', href: '#' },

    { icon: Lightbulb, title: 'नवाचार एवं उद्यमन केंद्र', subtitle: 'Centre for Innovation & Incubation', href: '#' },
    { icon: Users, title: 'मालवीय मिशन शिक्षक प्रशिक्षण केंद्र', subtitle: 'Malaviya Mission Teacher Training Center', href: '#' },
    { icon: Phone, title: 'प्रशिक्षण और प्लेसमेंट सेल', subtitle: 'Training & Placement Cell', href: '#' },
    { icon: Users, title: 'प्रकोष्ठ और क्लब', subtitle: 'Cells & Clubs', href: '#' },
    { icon: Award, title: 'दीक्षांत समारोह', subtitle: 'Convocation', href: '#' },
    { icon: Briefcase, title: 'विश्वविद्यालय परामर्श प्रकोष्ठ', subtitle: 'University Consultancy Cell', href: '#' },

    { icon: FileText, title: 'सूचना का अधिकार', subtitle: 'RTI', href: '#' },
    { icon: FileCheck, title: 'अनिवार्य प्रकटीकरण', subtitle: 'Mandatory Disclosure', href: '#' },
    { icon: Globe, title: 'जी आई ए एन पोर्टल', subtitle: 'GIAN', href: '#', isNew: true },
    { icon: Globe, title: 'इस्वयं पोर्टल', subtitle: 'SWAYAM', href: '#' },
    { icon: BookOpen, title: 'ई-शिक्षा', subtitle: 'e-Learning', href: '#' },
    { icon: FileCheck, title: 'मुक्त शैक्षिक संसाधन', subtitle: 'Open Educational Resources (OER)', href: '#' },

    { icon: Heart, title: 'दान', subtitle: 'Donation', href: '#' },
    { icon: Heart, title: 'ह्रदयी अभिदाता कोष', subtitle: 'CUH Endowment Fund', href: '#' },
    { icon: Heart, title: 'रक्तदाता', subtitle: "Blood Donor's", href: '#' },
    { icon: FileCheck, title: 'शिकायत निवारण समिति', subtitle: 'Grievances Redressal Committee', href: '#' },
    { icon: Clipboard, title: 'शिकायत दर्ज करें', subtitle: 'Register Grievances', href: '#' },
    { icon: Phone, title: 'ईपीएबीएक्स (टेलीफोन निर्देशिका)', subtitle: 'EPABX (Telephone Directory)', href: '#' },

    { icon: Globe, title: 'वाई-फाई शिकायत', subtitle: 'WI-FI Complaints', href: '#' },
    { icon: Clipboard, title: 'प्रतिपुष्टि', subtitle: 'Feedback', href: '#' },
    { icon: Building2, title: 'डी. अंबेडकर केंद्र', subtitle: 'DR. Ambedkar Center of Excellence', href: '#' },
    { icon: Award, title: 'सुगम संधान सेवा प्रोग्राम', subtitle: 'NIRF', href: '#' },
    { icon: Globe, title: 'आई ई ई ई', subtitle: 'IEEE', href: '#' },
    { icon: Heart, title: 'एएसीयूएच', subtitle: 'Alumni Association', href: '#' },
  ]

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-secondary">
      <div className="w-full">
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-2">
            <NotepadIcon size={32} className="text-accent" />
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">
              शीघ्र संपर्क/Quick Links
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {quickLinks.map((link, i) => {
            const Icon = link.icon
            return (
              <Link key={i} href={link.href}>
                <div className="bg-white rounded-xl p-4 hover:shadow-lg hover:border-accent transition-all border border-transparent text-center cursor-pointer group h-full flex flex-col items-center justify-center">
                  <div className="mb-3 text-accent group-hover:scale-110 transition-transform">
                    <Icon size={32} />
                  </div>
                  <p className="font-serif font-bold text-foreground text-xs md:text-sm leading-tight">
                    {link.title}
                  </p>
                  <p className="text-muted-foreground text-xs md:text-sm leading-tight mt-1">
                    {link.subtitle}
                  </p>
                  {link.isNew && (
                    <span className="text-accent text-xs font-bold mt-2">✨</span>
                  )}
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
