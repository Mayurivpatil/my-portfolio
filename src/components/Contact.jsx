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
    <section id="contact" className="border-t border-dry-sage-700/40 bg-dry-sage-900/45 px-5 py-24 lg:px-8">
      <div className="mx-auto max-w-[1180px]">
        <SectionHeading eyebrow="Say hello" title="Let's Connect" text="I'm always interested in learning, building new projects and exploring development opportunities. Feel free to connect with me!" />
        <div className="grid gap-8 lg:grid-cols-[.75fr_1.25fr]">
          <motion.div {...reveal} className="space-y-4">
            <div className="flex items-center gap-4 rounded-2xl border border-dry-sage-700/45 bg-dry-sage-900 p-5 transition-colors duration-200 hover:border-baltic-blue-400/40">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-baltic-blue-500/10 text-baltic-blue-400"><Mail size={19} /></span><span className="min-w-0"><span className="block text-xs text-dry-sage-400">Email</span><span className="mt-1 block break-all text-sm">mayurivpatil2210@gmail.com</span></span>
            </div>
            <a href="https://github.com/Mayurivpatil" target="_blank" rel="noreferrer" aria-label="GitHub profile" className="flex items-center gap-4 rounded-2xl border border-dry-sage-700/45 bg-dry-sage-900 p-5 transition-colors duration-200 hover:border-baltic-blue-400/40">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-baltic-blue-500/10 text-baltic-blue-400"><GitHubMark size={19} /></span><span className="min-w-0"><span className="block text-xs text-dry-sage-400">GitHub</span><span className="mt-1 block text-sm">Mayurivpatil</span></span>
            </a>
            <a href="https://www.linkedin.com/in/mayurivpatil2210/" target="_blank" rel="noreferrer" aria-label="LinkedIn profile" className="flex items-center gap-4 rounded-2xl border border-dry-sage-700/45 bg-dry-sage-900 p-5 transition-colors duration-200 hover:border-baltic-blue-400/40">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-baltic-blue-500/10 text-baltic-blue-400"><LinkedInMark size={19} /></span><span className="min-w-0"><span className="block text-xs text-dry-sage-400">LinkedIn</span><span className="mt-1 block text-sm">mayurivpatil2210</span></span>
            </a>
          </motion.div>
          <motion.form {...reveal} onSubmit={submit} className="grid min-w-0 gap-4 rounded-2xl border border-dry-sage-700/45 bg-dry-sage-900 p-6 sm:grid-cols-2">
            <label className="text-sm text-dry-sage-300">Name<input required name="name" autoComplete="name" className="mt-2 w-full rounded-xl border border-dry-sage-700/45 bg-dry-sage-950/70 px-4 py-3 text-cream-50 outline-none transition-colors duration-200 hover:border-dry-sage-600 focus:border-baltic-blue-400/70 focus:ring-2 focus:ring-baltic-blue-400/15" /></label>
            <label className="text-sm text-dry-sage-300">Email<input required type="email" name="email" autoComplete="email" className="mt-2 w-full rounded-xl border border-dry-sage-700/45 bg-dry-sage-950/70 px-4 py-3 text-cream-50 outline-none transition-colors duration-200 hover:border-dry-sage-600 focus:border-baltic-blue-400/70 focus:ring-2 focus:ring-baltic-blue-400/15" /></label>
            <label className="text-sm text-dry-sage-300 sm:col-span-2">Subject<input required name="subject" className="mt-2 w-full rounded-xl border border-dry-sage-700/45 bg-dry-sage-950/70 px-4 py-3 text-cream-50 outline-none transition-colors duration-200 hover:border-dry-sage-600 focus:border-baltic-blue-400/70 focus:ring-2 focus:ring-baltic-blue-400/15" /></label>
            <label className="text-sm text-dry-sage-300 sm:col-span-2">Message<textarea required name="message" rows="5" className="mt-2 w-full resize-y rounded-xl border border-dry-sage-700/45 bg-dry-sage-950/70 px-4 py-3 text-cream-50 outline-none transition-colors duration-200 hover:border-dry-sage-600 focus:border-baltic-blue-400/70 focus:ring-2 focus:ring-baltic-blue-400/15" /></label>
            <button type="submit" disabled={isSubmitting} className="inline-flex min-h-11 w-fit items-center gap-2 rounded-xl bg-baltic-blue-500 px-5 py-3 text-sm font-semibold text-dry-sage-950 transition hover:bg-baltic-blue-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-baltic-blue-300 disabled:cursor-not-allowed disabled:opacity-70">{isSubmitting ? 'Sending...' : 'Send Message'} <Send size={16} /></button>
            {submissionStatus && <p role={submissionStatus.type === 'error' ? 'alert' : 'status'} className={`sm:col-span-2 text-sm ${submissionStatus.type === 'error' ? 'text-vanilla-custard-300' : 'text-baltic-blue-300'}`}>{submissionStatus.message}</p>}
          </motion.form>
        </div>
      </div>
    </section>
  )
}
