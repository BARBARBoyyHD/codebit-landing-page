'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

const whatsappConsultation = "https://api.whatsapp.com/send?phone=6283172941924&text=Saya%20ingin%20konsultasi";
const whatsappOrder = "https://api.whatsapp.com/send?phone=6283172941924&text=Saya%20ingin%20pesan%20website%20sekarang%20!";

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <motion.footer 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="bg-secondary/20 border-t border-primary/20 py-12 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8"
        >
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">CB</span>
              </div>
              <span className="text-lg font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                CodeBit
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              Solusi digital terdepan untuk mengembangkan bisnis Anda ke level berikutnya.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Layanan</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="text-muted-foreground hover:text-primary transition-colors">Landing Page</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary transition-colors">Company Profile</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary transition-colors">Web Application</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary transition-colors">Maintenance</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Perusahaan</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="text-muted-foreground hover:text-primary transition-colors">Tentang Kami</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary transition-colors">Portfolio</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary transition-colors">Blog</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary transition-colors">Karir</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Kontak</h4>
            <ul className="space-y-2 text-sm">
              <li className="text-muted-foreground">Email: hello@codebit.id</li>
              <li
                className="text-muted-foreground hover:text-primary transition-colors cursor-pointer"
                onClick={() => window.open(whatsappConsultation, '_blank')}
              >
                WhatsApp: +62 831 7294 1924
              </li>
              <li className="text-muted-foreground">Lokasi: Jakarta, Indonesia</li>
            </ul>
          </div>
        </motion.div>

        {/* Divider */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
          className="border-t border-primary/20 py-8"
        />

        {/* Bottom Footer */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-muted-foreground"
        >
          <p>&copy; {currentYear} CodeBit. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link>
            <Link href="#" className="hover:text-primary transition-colors">Sitemap</Link>
          </div>
        </motion.div>
      </div>
    </motion.footer>
  )
}
