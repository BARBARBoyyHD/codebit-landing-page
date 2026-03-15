'use client'

import { Card } from '@/components/ui/card'
import { ExternalLink } from 'lucide-react'
import { motion } from 'framer-motion'

export function PortfolioSection() {
  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      category: 'Web Application',
      image: '🛒',
      description: 'Platform e-commerce fully featured dengan payment gateway dan inventory management'
    },
    {
      id: 2,
      title: 'SaaS Dashboard',
      category: 'Web Application',
      image: '📊',
      description: 'Dashboard analytics real-time dengan data visualization yang powerful'
    },
    {
      id: 3,
      title: 'Agency Landing Page',
      category: 'Landing Page',
      image: '🎨',
      description: 'Landing page premium untuk agensi kreatif dengan konversi tinggi'
    },
    {
      id: 4,
      title: 'Corporate Website',
      category: 'Company Profile',
      image: '🏢',
      description: 'Website korporat profesional dengan portfolio lengkap dan blog integration'
    }
  ]

  return (
    <section id="portfolio" className="py-20 px-4 sm:px-6 lg:px-8">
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
            <span className="text-foreground">Portfolio </span>
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Terbaru Kami
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Lihat hasil karya kami yang telah membantu ratusan klien mencapai kesuksesan digital
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
            >
              <Card
                className="group overflow-hidden border-primary/20 hover:border-primary/50 transition-all duration-300"
              >
                <div className="relative h-64 bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center overflow-hidden">
                  {/* Image Placeholder */}
                  <div className="text-7xl group-hover:scale-110 transition-transform duration-300">
                    {project.image}
                  </div>

                  {/* Overlay */}
                  <motion.div 
                    className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-end p-4"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                  >
                    <motion.button 
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="text-primary hover:text-accent transition-colors"
                    >
                      <ExternalLink className="w-5 h-5" />
                    </motion.button>
                  </motion.div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="inline-block px-3 py-1 bg-primary/20 rounded-full mb-3">
                    <span className="text-xs font-semibold text-primary">{project.category}</span>
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {project.description}
                  </p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
