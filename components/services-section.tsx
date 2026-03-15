'use client'

import { Card } from '@/components/ui/card'
import { Globe, Briefcase, Code, ArrowRight } from 'lucide-react'

export function ServicesSection() {
  const services = [
    {
      id: 1,
      icon: Globe,
      title: 'Landing Page',
      description: 'Halaman pertama yang menakjubkan untuk mengonversi pengunjung menjadi pelanggan. Desain modern dengan performa tinggi.',
      features: ['Responsive Design', 'SEO Optimized', 'Fast Loading']
    },
    {
      id: 2,
      icon: Briefcase,
      title: 'Company Profile',
      description: 'Bangun kredibilitas bisnis Anda dengan website company profile yang profesional dan informatif.',
      features: ['Portfolio Integration', 'Team Showcase', 'Contact System']
    },
    {
      id: 3,
      icon: Code,
      title: 'Web Application',
      description: 'Aplikasi web custom yang scalable dan powerful untuk mendukung operasional bisnis modern Anda.',
      features: ['Custom Development', 'Database Integration', 'Real-time Updates']
    }
  ]

  return (
    <section id="layanan" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="text-foreground">Layanan </span>
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Unggulan Kami
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Kami menyediakan solusi digital lengkap untuk mengembangkan bisnis Anda ke level berikutnya
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service) => {
            const Icon = service.icon
            return (
              <Card
                key={service.id}
                className="group bg-card hover:bg-secondary/30 border-primary/20 hover:border-primary/50 transition-all duration-300 overflow-hidden"
              >
                <div className="p-8">
                  {/* Icon Background */}
                  <div className="inline-block p-3 bg-primary/20 rounded-lg mb-4 group-hover:bg-primary/30 transition-colors">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-foreground mb-3">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-muted-foreground mb-6 text-sm leading-relaxed">
                    {service.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="text-sm text-muted-foreground flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <button className="inline-flex items-center gap-2 text-primary hover:gap-3 transition-all font-semibold text-sm">
                    Pelajari Lebih
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
