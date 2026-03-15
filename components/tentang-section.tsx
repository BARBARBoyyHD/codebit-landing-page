'use client'

import { Card } from '@/components/ui/card'
import { motion } from 'framer-motion'
import { Users, Target, Award, Heart } from 'lucide-react'

export function TentangSection() {
  const values = [
    {
      icon: Target,
      title: 'Visi',
      description: 'Menjadi partner digital terpercaya untuk transformasi bisnis di era digital'
    },
    {
      icon: Award,
      title: 'Kualitas',
      description: 'Kami berkomitmen memberikan hasil terbaik dengan standar industri tertinggi'
    },
    {
      icon: Users,
      title: 'Tim Expert',
      description: 'Tim profesional berpengalaman siap mewujudkan visi digital Anda'
    },
    {
      icon: Heart,
      title: 'Passion',
      description: 'Setiap proyek kami kerjakan dengan dedikasi dan perhatian penuh'
    }
  ]

  return (
    <section id="tentang" className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/20">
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
            <span className="text-foreground">Tentang </span>
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              CodeBit
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Kami adalah tim profesional yang berdedikasi untuk membantu bisnis Anda tumbuh di era digital
          </p>
        </motion.div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Left - Image/Visual */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative h-80 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl border border-primary/20 flex items-center justify-center overflow-hidden">
              <motion.div
                animate={{
                  scale: [1, 1.05, 1],
                  rotate: [0, 2, -2, 0]
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="text-8xl"
              >
                🚀
              </motion.div>
            </div>
          </motion.div>

          {/* Right - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-bold text-foreground">
              Partner Digital Terpercaya Anda
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              CodeBit didirikan dengan satu misi: membantu bisnis tradisional bertransformasi menjadi bisnis digital yang kompetitif dan profitable.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Dengan pengalaman menangani ratusan proyek dari berbagai industri, kami memahami bahwa setiap bisnis memiliki kebutuhan unik. Oleh karena itu, kami memberikan solusi yang tailored dan result-driven.
            </p>
          </motion.div>
        </div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 + 0.5 }}
              viewport={{ once: true }}
              whileHover={{ y: -8, scale: 1.03 }}
            >
              <Card className="p-6 text-center bg-card border-primary/20 hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/10">
                <div className="inline-flex items-center justify-center h-14 w-14 rounded-full bg-primary/20 mb-4">
                  <value.icon className="h-7 w-7 text-primary" />
                </div>
                <h4 className="text-lg font-semibold text-foreground mb-2">
                  {value.title}
                </h4>
                <p className="text-muted-foreground text-sm">
                  {value.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
