'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { Twitter } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  const links = {
    company: [
      { label: 'Home', href: '/' },
      { label: 'Portfolio', href: '/portfolio' },
      { label: 'Contact', href: '/contact' },
    ],
    social: [
      { icon: Twitter, href: '#', label: 'X (Twitter)' },
    ],
  }

  return (
    <footer className="relative border-t border-border bg-background">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="font-display text-2xl font-bold gradient-text mb-4">
              Asyxa
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Transform your vision into reality. We create digital experiences that drive real results for your business.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-display font-semibold mb-4">Company</h3>
            <div className="space-y-3">
              {links.company.map((link) => (
                <div key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display font-semibold mb-4">Get in Touch</h3>
            <a
              href="mailto:contact@asyxa.com"
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              contact@asyxa.com
            </a>

            <div className="flex gap-4 mt-6">
              {links.social.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-10 h-10 rounded-full bg-secondary border border-border hover:border-primary flex items-center justify-center transition-colors"
                >
                  <social.icon className="w-5 h-5 text-muted-foreground" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {currentYear} Asyxa. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground">
            Developed by{' '}
            <a
              href="https://www.linkedin.com/in/khasimakram/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors underline"
            >
              Khasim.A
            </a>
          </p>
        </div>
      </div>

      {/* Background accent */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
    </footer>
  )
}
