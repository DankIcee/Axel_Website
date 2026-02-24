'use client'

import { motion } from 'framer-motion'
import { ProjectBlueprintForm } from '@/components/ui/project-blueprint-form'
import { Footer } from '@/components/footer'
import Link from 'next/link'
import { ArrowLeft, Mail, MessageSquare } from 'lucide-react'

export default function ContactPage() {
  return (
    <>
    <main className="min-h-screen">
      {/* Navigation */}
      <div className="fixed top-0 left-0 right-0 z-50 glass-panel border-b border-border">
        <div className="container mx-auto px-6 py-4">
          <Link href="/">
            <motion.button
              whileHover={{ x: -4 }}
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Back to Home</span>
            </motion.button>
          </Link>
        </div>
      </div>

      {/* Header */}
      <section className="relative pt-32 pb-12 px-6 overflow-hidden">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 text-primary mb-6"
            >
              <MessageSquare className="w-8 h-8" />
            </motion.div>

            <h1 className="font-display text-6xl md:text-7xl font-bold mb-6">
              Project{' '}
              <span className="gradient-text">
                Blueprint
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Let's architect something extraordinary together. Share your vision and we'll transform it into reality.
            </p>
          </motion.div>
        </div>

        {/* Background accent */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      </section>

      {/* Form */}
      <section className="py-12 px-6 pb-32">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-panel glow-border rounded-3xl p-8 md:p-12"
          >
            <ProjectBlueprintForm />
          </motion.div>
        </div>
      </section>

      {/* Alternative contact */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <Mail className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="font-display text-2xl font-semibold mb-3">
              Prefer Email?
            </h3>
            <p className="text-muted-foreground mb-4">
              Reach out directly at
            </p>
            <a
              href="mailto:khasim.a@asyxa.com"
              className="text-primary hover:text-primary/80 transition-colors font-mono"
            >
              khasim.a@asyxa.com
            </a>
          </motion.div>
        </div>
      </section>
    </main>
    <Footer />
    </>
  )
}
