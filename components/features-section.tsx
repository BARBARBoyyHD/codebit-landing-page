'use client'

import { Card } from '@/components/ui/card'
import { Check } from 'lucide-react'
import { motion } from 'framer-motion'

export function FeaturesSection() {
  const features = [
    {
      title: 'Desain Modern & Minimalis',
      description: 'Interface yang clean dan intuitif dengan user experience terbaik'
    },
    {
      title: 'Performance Tinggi',
      description: 'Loading cepat dan optimasi SEO untuk ranking lebih baik'
    },
    {
      title: 'Mobile Responsive',
      description: 'Tampilan sempurna di semua device dari mobile hingga desktop'
    },
    {
      title: 'Security Terjamin',
      description: 'Enkripsi data dan proteksi keamanan tingkat enterprise'
    },
    {
      title: 'Support 24/7',
      description: 'Tim support siap membantu Anda kapan saja'
    },
    {
      title: 'Maintenance & Updates',
      description: 'Update berkala dan maintenance gratis selama 1 tahun'
    }
  ]

  return (
    <section id="fitur" className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/20 border-y border-primary/20">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="text-foreground">Mengapa Pilih </span>
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              CodeBit?
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Kami berkomitmen memberikan kualitas terbaik dengan harga kompetitif
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8, scale: 1.02 }}
            >
              <Card
                className="group bg-card border-primary/20 hover:border-primary/50 transition-all p-6 hover:shadow-lg hover:shadow-primary/10"
              >
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-primary/20 group-hover:bg-primary/30 transition-colors">
                      <Check className="h-5 w-5 text-primary" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
