'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import Link from 'next/link'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'

const formSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  company: z.string().optional(),
  phone: z.string().optional(),
  service: z.string().min(1),
  budget: z.string().min(1),
  message: z.string().min(10),
})

type FormData = z.infer<typeof formSchema>

const services = ['Website Dev (WordPress, Framer etc.)', 'Mobile App', 'AI Apps', 'Automation', 'Other', 'Consulting']
const budgets = ['$0 - $1K', '$1K - $2.5K', '$2.5K - $5K', '$5K - $10K', '$10K - $20K']

export default function ContactV2() {
  const [step, setStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  })

  const selectedService = watch('service')
  const selectedBudget = watch('budget')

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true)

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (!response.ok) throw new Error('Failed')
      setIsSuccess(true)
    } catch (error) {
      alert('Failed to send. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSuccess) {
    return (
      <>
        <Navigation />
        <main className="min-h-screen bg-[#0a0a0a] flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center max-w-2xl"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="w-24 h-24 mx-auto mb-8 border-4 border-[#6366f1] rounded-full flex items-center justify-center"
            >
              <span className="text-5xl">✓</span>
            </motion.div>

            <h1 className="font-display text-6xl font-bold text-white mb-4">
              Message Sent
            </h1>

            <p className="text-xl text-zinc-400 mb-8">
              We'll review your project and get back to you within 24 hours.
            </p>

            <Link href="/">
              <button className="px-8 py-4 bg-[#6366f1] text-white font-medium">
                Back to Home
              </button>
            </Link>
          </motion.div>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-[#0a0a0a] flex items-center justify-center p-6">
        <div className="w-full max-w-4xl">
        {/* Header */}
        <Link href="/">
          <motion.button
            whileHover={{ x: -4 }}
            className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors mb-12"
          >
            <span className="text-2xl">←</span>
            <span>Back</span>
          </motion.button>
        </Link>

        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-2 h-2 rounded-full bg-[#6366f1]" />
            <span className="text-sm tracking-[0.2em] uppercase text-zinc-500">
              Let's Talk
            </span>
          </div>

          <h1 className="font-display text-[clamp(3rem,10vw,10rem)] font-black leading-[0.85] tracking-tighter text-white mb-6">
            Start a<br/>Project
          </h1>

          <p className="text-xl text-zinc-400">
            Tell us what you need. We'll make it happen.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-12">
          {/* Step 1: Basics */}
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-sm uppercase tracking-wider text-zinc-600 mb-3">
                      Name *
                    </label>
                    <input
                      {...register('name')}
                      className="w-full bg-transparent border-b-2 border-zinc-800 focus:border-[#6366f1] outline-none text-2xl text-white py-3 transition-colors"
                      placeholder="John Doe"
                    />
                    {errors.name && <p className="text-red-500 text-sm mt-2">Required</p>}
                  </div>

                  <div>
                    <label className="block text-sm uppercase tracking-wider text-zinc-600 mb-3">
                      Email *
                    </label>
                    <input
                      {...register('email')}
                      type="email"
                      className="w-full bg-transparent border-b-2 border-zinc-800 focus:border-[#6366f1] outline-none text-2xl text-white py-3 transition-colors"
                      placeholder="john@company.com"
                    />
                    {errors.email && <p className="text-red-500 text-sm mt-2">Invalid email</p>}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-sm uppercase tracking-wider text-zinc-600 mb-3">
                      Company (Optional)
                    </label>
                    <input
                      {...register('company')}
                      className="w-full bg-transparent border-b-2 border-zinc-800 focus:border-[#6366f1] outline-none text-2xl text-white py-3 transition-colors"
                      placeholder="Acme Inc."
                    />
                  </div>

                  <div>
                    <label className="block text-sm uppercase tracking-wider text-zinc-600 mb-3">
                      Phone (Optional)
                    </label>
                    <input
                      {...register('phone')}
                      type="tel"
                      className="w-full bg-transparent border-b-2 border-zinc-800 focus:border-[#6366f1] outline-none text-2xl text-white py-3 transition-colors"
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 2: Service */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <label className="block text-sm uppercase tracking-wider text-zinc-600 mb-6">
                  What do you need? *
                </label>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {services.map((service) => (
                    <motion.button
                      key={service}
                      type="button"
                      onClick={() => setValue('service', service)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`p-6 border-2 text-left transition-all ${
                        selectedService === service
                          ? 'border-[#6366f1] bg-[#6366f1]/10'
                          : 'border-zinc-800 hover:border-zinc-700'
                      }`}
                    >
                      <span className="text-lg font-medium text-white">{service}</span>
                    </motion.button>
                  ))}
                </div>
                {errors.service && <p className="text-red-500 text-sm mt-4">Please select a service</p>}
              </motion.div>
            )}

            {/* Step 3: Budget */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <label className="block text-sm uppercase tracking-wider text-zinc-600 mb-6">
                  Budget Range *
                </label>

                <div className="grid grid-cols-2 gap-4">
                  {budgets.map((budget) => (
                    <motion.button
                      key={budget}
                      type="button"
                      onClick={() => setValue('budget', budget)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`p-8 border-2 text-center transition-all ${
                        selectedBudget === budget
                          ? 'border-[#6366f1] bg-[#6366f1]/10'
                          : 'border-zinc-800 hover:border-zinc-700'
                      }`}
                    >
                      <span className="text-2xl font-bold text-white">{budget}</span>
                    </motion.button>
                  ))}
                </div>
                {errors.budget && <p className="text-red-500 text-sm mt-4">Please select a budget</p>}
              </motion.div>
            )}

            {/* Step 4: Message */}
            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <label className="block text-sm uppercase tracking-wider text-zinc-600 mb-3">
                  Tell us about your project *
                </label>
                <textarea
                  {...register('message')}
                  rows={8}
                  className="w-full bg-transparent border-2 border-zinc-800 focus:border-[#6366f1] outline-none text-lg text-white p-6 transition-colors resize-none"
                  placeholder="What are you building? What problems are you solving?"
                />
                {errors.message && <p className="text-red-500 text-sm mt-2">At least 10 characters</p>}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-between pt-8 border-t border-zinc-800">
            {step > 1 && (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                className="px-8 py-4 border border-zinc-800 hover:border-[#6366f1] text-white transition-colors"
              >
                Back
              </button>
            )}

            {step < 4 ? (
              <button
                type="button"
                onClick={() => setStep(step + 1)}
                className="ml-auto px-8 py-4 bg-[#6366f1] text-white font-medium"
              >
                Continue
              </button>
            ) : (
              <button
                type="submit"
                disabled={isSubmitting}
                className="ml-auto px-8 py-4 bg-[#6366f1] text-white font-medium disabled:opacity-50"
              >
                {isSubmitting ? 'Sending...' : 'Submit'}
              </button>
            )}
          </div>
        </form>
        </div>
      </main>
      <Footer />
    </>
  )
}
