'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Check, Loader2, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'

const formSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email'),
  company: z.string().optional(),
  projectType: z.string().min(1, 'Please select a project type'),
  budget: z.number().min(5000).max(500000),
  message: z.string().min(10, 'Please provide more details about your project'),
})

type FormData = z.infer<typeof formSchema>

const projectTypes = [
  { value: 'web-app', label: 'Web Application', emoji: '🌐' },
  { value: 'mobile-app', label: 'Mobile App', emoji: '📱' },
  { value: 'ecosystem', label: 'Full Ecosystem', emoji: '🚀' },
  { value: 'design', label: 'Design System', emoji: '🎨' },
]

const budgetMarks = [
  { value: 5000, label: '$5K' },
  { value: 25000, label: '$25K' },
  { value: 100000, label: '$100K' },
  { value: 250000, label: '$250K' },
  { value: 500000, label: '$500K+' },
]

export function ProjectBlueprintForm() {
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
    defaultValues: {
      budget: 25000,
    },
  })

  const selectedProjectType = watch('projectType')
  const budget = watch('budget')

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true)

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      if (!response.ok) throw new Error('Failed to send')

      setIsSuccess(true)
    } catch (error) {
      console.error('Error:', error)
      alert('Failed to send message. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const nextStep = () => setStep((s) => Math.min(s + 1, 4))
  const prevStep = () => setStep((s) => Math.max(s - 1, 1))

  if (isSuccess) {
    return (
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center justify-center min-h-[500px] text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 15 }}
          className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mb-6"
        >
          <Check className="w-10 h-10 text-primary" strokeWidth={3} />
        </motion.div>

        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="font-display text-3xl font-bold mb-3"
        >
          Message Sent Successfully!
        </motion.h3>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-muted-foreground max-w-md"
        >
          We've received your project blueprint. Our team will review it and get back to you within 24 hours.
        </motion.p>
      </motion.div>
    )
  }

  return (
    <div className="w-full max-w-3xl mx-auto">
      {/* Progress bar */}
      <div className="mb-12">
        <div className="flex justify-between mb-3">
          {[1, 2, 3, 4].map((s) => (
            <div
              key={s}
              className={cn(
                'w-1/4 h-1 rounded-full transition-all duration-500',
                s <= step ? 'bg-primary' : 'bg-border'
              )}
            />
          ))}
        </div>
        <p className="text-sm text-muted-foreground text-center">
          Step {step} of 4
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div>
                <label className="block text-sm font-medium mb-3 text-muted-foreground">
                  Your Name
                </label>
                <input
                  {...register('name')}
                  className="w-full px-6 py-4 rounded-xl bg-secondary border border-border focus:border-primary outline-none transition-colors font-mono"
                  placeholder="John Doe"
                />
                {errors.name && (
                  <p className="text-sm text-red-500 mt-2">{errors.name.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-3 text-muted-foreground">
                  Email Address
                </label>
                <input
                  {...register('email')}
                  type="email"
                  className="w-full px-6 py-4 rounded-xl bg-secondary border border-border focus:border-primary outline-none transition-colors font-mono"
                  placeholder="john@company.com"
                />
                {errors.email && (
                  <p className="text-sm text-red-500 mt-2">{errors.email.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-3 text-muted-foreground">
                  Company (Optional)
                </label>
                <input
                  {...register('company')}
                  className="w-full px-6 py-4 rounded-xl bg-secondary border border-border focus:border-primary outline-none transition-colors font-mono"
                  placeholder="Acme Inc."
                />
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <label className="block text-sm font-medium mb-4 text-muted-foreground">
                What are you building?
              </label>

              <div className="grid grid-cols-2 gap-4">
                {projectTypes.map((type) => (
                  <motion.button
                    key={type.value}
                    type="button"
                    onClick={() => setValue('projectType', type.value)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={cn(
                      'p-6 rounded-xl border-2 transition-all duration-300 text-left',
                      selectedProjectType === type.value
                        ? 'border-primary bg-primary/5'
                        : 'border-border bg-secondary hover:border-primary/50'
                    )}
                  >
                    <div className="text-3xl mb-3">{type.emoji}</div>
                    <div className="font-display font-semibold">{type.label}</div>
                  </motion.button>
                ))}
              </div>
              {errors.projectType && (
                <p className="text-sm text-red-500">{errors.projectType.message}</p>
              )}
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <label className="block text-sm font-medium mb-4 text-muted-foreground">
                Project Budget: ${budget.toLocaleString()}
              </label>

              <input
                type="range"
                min={5000}
                max={500000}
                step={5000}
                value={budget}
                onChange={(e) => setValue('budget', parseInt(e.target.value))}
                className="w-full h-2 bg-secondary rounded-lg appearance-none cursor-pointer accent-primary"
              />

              <div className="flex justify-between text-xs text-muted-foreground mt-2">
                {budgetMarks.map((mark) => (
                  <span key={mark.value}>{mark.label}</span>
                ))}
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <label className="block text-sm font-medium mb-3 text-muted-foreground">
                Tell us about your project
              </label>

              <textarea
                {...register('message')}
                rows={8}
                className="w-full px-6 py-4 rounded-xl bg-secondary border border-border focus:border-primary outline-none transition-colors font-mono resize-none"
                placeholder="// Describe your vision, goals, and key requirements..."
              />
              {errors.message && (
                <p className="text-sm text-red-500">{errors.message.message}</p>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex justify-between pt-8">
          {step > 1 && (
            <motion.button
              type="button"
              onClick={prevStep}
              whileHover={{ x: -4 }}
              className="px-6 py-3 rounded-xl border border-border hover:border-primary transition-colors"
            >
              Back
            </motion.button>
          )}

          <motion.button
            type={step === 4 ? 'submit' : 'button'}
            onClick={step === 4 ? undefined : nextStep}
            disabled={isSubmitting}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={cn(
              'px-8 py-3 rounded-xl bg-primary text-primary-foreground font-medium transition-all',
              'flex items-center gap-2',
              step === 1 && 'ml-auto',
              isSubmitting && 'opacity-50 cursor-not-allowed'
            )}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Sending...
              </>
            ) : step === 4 ? (
              <>
                Submit
                <Sparkles className="w-4 h-4" />
              </>
            ) : (
              'Next'
            )}
          </motion.button>
        </div>
      </form>
    </div>
  )
}
