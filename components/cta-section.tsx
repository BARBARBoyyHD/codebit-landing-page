'use client'

import { Button } from '@/components/ui/button'
import { ArrowRight, Calendar } from 'lucide-react'
import { motion } from 'framer-motion'

const whatsappConsultation = "https://api.whatsapp.com/send?phone=6283172941924&text=Saya%20ingin%20konsultasi";
const whatsappOrder = "https://api.whatsapp.com/send?phone=6283172941924&text=Saya%20ingin%20pesan%20website%20sekarang%20!";

export function CTASection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto"
      >
        <div className="relative rounded-3xl border border-primary/30 overflow-hidden">
          {/* Background Gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />

          {/* Content */}
          <div className="relative p-12 sm:p-16 text-center">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-4xl sm:text-5xl font-bold mb-4"
            >
              <span className="text-foreground">Siap Mengembangkan </span>
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Bisnis Digital Anda?
              </span>
            </motion.h2>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
              className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed"
            >
              Jangan lewatkan kesempatan untuk mentransformasi bisnis Anda. Dapatkan konsultasi gratis dari expert kami hari ini!
            </motion.p>

            {/* CTA Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              viewport={{ once: true }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground group"
                onClick={() => window.open(whatsappOrder, '_blank')}
              >
                <Calendar className="w-5 h-5 mr-2" />
                Pesan Konsultasi Gratis
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary/50 hover:bg-primary/10"
              >
                Hubungi Kami Sekarang
              </Button>
            </motion.div>

            {/* Contact Info */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              viewport={{ once: true }}
              className="mt-12 pt-8 border-t border-primary/20 flex flex-col sm:flex-row justify-center gap-8"
            >
              <motion.div 
                whileHover={{ y: -5 }}
                className="text-center"
              >
                <p className="text-sm text-muted-foreground mb-1">Email</p>
                <p className="text-lg font-semibold text-foreground">hello@codebit.id</p>
              </motion.div>
              <motion.div 
                whileHover={{ y: -5 }}
                className="text-center"
              >
                <p className="text-sm text-muted-foreground mb-1">Phone</p>
                <p className="text-lg font-semibold text-foreground">+62 812 3456 7890</p>
              </motion.div>
              <motion.div 
                whileHover={{ y: -5 }}
                className="text-center"
              >
                <p className="text-sm text-muted-foreground mb-1">Response Time</p>
                <p className="text-lg font-semibold text-foreground">{'<'} 1 Jam</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
