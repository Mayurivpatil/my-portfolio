import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import emailjs from '@emailjs/browser'
import { GitHubMark, LinkedInMark } from './SocialLinks'
import { Mail, Send } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { reveal } from '../utils/motion'

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submissionStatus, setSubmissionStatus] = useState(null)
  const submittingRef = useRef(false)

  useEffect(() => {
    if (submissionStatus?.type !== 'success') return

    const timeoutId = setTimeout(() => {
      setSubmissionStatus(current => current?.type === 'success' ? null : current)
    }, 10_000)

    return () => clearTimeout(timeoutId)
  }, [submissionStatus])

  const submit = async (event) => {
    event.preventDefault()
    const form = event.currentTarget
    if (submittingRef.current || !form.reportValidity()) return

    const data = new FormData(form)
    const templateParams = {
      name: String(data.get('name') || '').trim(),
      email: String(data.get('email') || '').trim(),
      subject: String(data.get('subject') || '').trim(),
      message: String(data.get('message') || '').trim(),
    }

    if (Object.values(templateParams).some(value => !value)) {
      setSubmissionStatus({ type: 'error', message: 'Please complete all required fields.' })
      return
    }

    submittingRef.current = true
    setIsSubmitting(true)
    setSubmissionStatus(null)

    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

      if ([serviceId, templateId, publicKey].some(value => !value || value.startsWith('YOUR_'))) {
        throw new Error('EmailJS is not configured. Add your service ID, template ID, and public key to the project .env file, then restart Vite.')
      }

      await emailjs.send(serviceId, templateId, {
        ...templateParams,
        reply_to: templateParams.email,
      }, { publicKey })

      form.reset()
      setSubmissionStatus({ type: 'success', message: 'Message sent successfully. Thank you for reaching out!' })
    } catch (error) {
      console.error('Unable to send the contact form through EmailJS.', error)
      setSubmissionStatus({
        type: 'error',
        message: error instanceof Error ? error.message : 'Unable to send your message. Please try again.',
      })
    } finally {
      submittingRef.current = false
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="border-t border-border-color bg-bg-secondary/25 px-5 py-24 lg:px-8">
      <div className="mx-auto max-w-295">
        <SectionHeading eyebrow="Say hello" title="Let's Connect" text="I'm always interested in learning, building new projects and exploring development opportunities. Feel free to connect with me!" />
        <div className="grid gap-8 lg:grid-cols-[.75fr_1.25fr]">
          <motion.div {...reveal} className="space-y-4">
            <div className="flex min-w-0 items-center gap-4 rounded-2xl border border-border-color bg-bg-secondary p-5 transition-colors duration-200 hover:border-accent-primary/60">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-accent-primary/20 bg-accent-primary/5 text-accent-primary"><Mail size={19} /></span><span className="min-w-0"><span className="block text-xs text-text-muted">Email</span><span className="mt-1 block break-all text-sm text-text-primary">mayurivpatil2210@gmail.com</span></span>
            </div>
            <a href="https://github.com/Mayurivpatil" target="_blank" rel="noreferrer" aria-label="GitHub profile" className="flex min-w-0 items-center gap-4 rounded-2xl border border-border-color bg-bg-secondary p-5 transition-colors duration-200 hover:border-accent-primary/60 focus-visible:outline-2 focus-visible:outline-accent-primary">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-accent-primary/20 bg-accent-primary/5 text-accent-primary"><GitHubMark size={19} /></span><span className="min-w-0"><span className="block text-xs text-text-muted">GitHub</span><span className="mt-1 block wrap-break-word text-sm text-text-primary">Mayurivpatil</span></span>
            </a>
            <a href="https://www.linkedin.com/in/mayurivpatil2210/" target="_blank" rel="noreferrer" aria-label="LinkedIn profile" className="flex min-w-0 items-center gap-4 rounded-2xl border border-border-color bg-bg-secondary p-5 transition-colors duration-200 hover:border-accent-primary/60 focus-visible:outline-2 focus-visible:outline-accent-primary">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-accent-primary/20 bg-accent-primary/5 text-accent-primary"><LinkedInMark size={19} /></span><span className="min-w-0"><span className="block text-xs text-text-muted">LinkedIn</span><span className="mt-1 block wrap-break-word text-sm text-text-primary">mayurivpatil2210</span></span>
            </a>
          </motion.div>
          <motion.form {...reveal} onSubmit={submit} className="grid min-w-0 gap-4 rounded-2xl border border-border-color bg-bg-secondary p-5 sm:grid-cols-2 sm:p-6">
            <label className="min-w-0 text-sm text-text-secondary">Name<input required name="name" autoComplete="name" className="mt-2 w-full min-w-0 rounded-lg border border-border-color bg-bg-primary px-4 py-3 text-text-primary outline-none transition-colors hover:border-text-muted focus:border-accent-primary focus:ring-2 focus:ring-accent-primary/20" /></label>
            <label className="min-w-0 text-sm text-text-secondary">Email<input required type="email" name="email" autoComplete="email" className="mt-2 w-full min-w-0 rounded-lg border border-border-color bg-bg-primary px-4 py-3 text-text-primary outline-none transition-colors hover:border-text-muted focus:border-accent-primary focus:ring-2 focus:ring-accent-primary/20" /></label>
            <label className="min-w-0 text-sm text-text-secondary sm:col-span-2">Subject<input required name="subject" className="mt-2 w-full min-w-0 rounded-lg border border-border-color bg-bg-primary px-4 py-3 text-text-primary outline-none transition-colors hover:border-text-muted focus:border-accent-primary focus:ring-2 focus:ring-accent-primary/20" /></label>
            <label className="min-w-0 text-sm text-text-secondary sm:col-span-2">Message<textarea required name="message" rows="5" className="mt-2 w-full min-w-0 resize-y rounded-lg border border-border-color bg-bg-primary px-4 py-3 text-text-primary outline-none transition-colors hover:border-text-muted focus:border-accent-primary focus:ring-2 focus:ring-accent-primary/20" /></label>
            <button type="submit" disabled={isSubmitting} className="inline-flex min-h-11 w-fit items-center gap-2 rounded-lg bg-accent-primary px-5 py-3 text-sm font-semibold text-bg-primary transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-accent-primary disabled:cursor-not-allowed disabled:opacity-70">{isSubmitting ? 'Sending...' : 'Send Message'} <Send size={16} /></button>
            {submissionStatus && <p role={submissionStatus.type === 'error' ? 'alert' : 'status'} className={`sm:col-span-2 text-sm ${submissionStatus.type === 'error' ? 'text-accent-hover' : 'text-accent-primary'}`}>{submissionStatus.message}</p>}
          </motion.form>
        </div>
      </div>
    </section>
  )
}
