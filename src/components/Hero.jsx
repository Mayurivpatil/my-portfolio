import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, Download, Mail, Sparkles } from 'lucide-react'
import { GitHubMark, LinkedInMark, SocialLink } from './SocialLinks'

export default function Hero() {
  const [word, setWord] = useState('React.js')
  const [resumeAvailable, setResumeAvailable] = useState(false)

  useEffect(() => {
    const words = ['React.js', 'Node.js', 'JavaScript', 'Full-Stack Apps']
    let i = 0
    const timer = setInterval(() => { i = (i + 1) % words.length; setWord(words[i]) }, 2200)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    let active = true
    const controller = new AbortController()
    fetch('/assets/Mayuri_Patil_Resume.pdf', { method: 'HEAD', signal: controller.signal })
      .then(response => {
        if (active) setResumeAvailable(Boolean(response.ok && response.headers.get('content-type')?.includes('application/pdf')))
      })
      .catch(error => {
        if (active && error.name !== 'AbortError') console.error('Unable to verify the resume PDF.', error)
      })
    return () => {
      active = false
      controller.abort()
    }
  }, [])

  return (
    <section id="home" className="flex min-h-screen items-center bg-linear-to-b from-bg-secondary/35 via-bg-primary to-bg-primary pt-18">
      <div className="mx-auto flex w-full max-w-295 justify-center px-5 py-20 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="flex w-full max-w-195 flex-col items-center text-center"
        >
          <p className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-accent-primary">
            <Sparkles size={16} aria-hidden="true" />
            Open to learning and opportunities
          </p>
          <h1 className="wrap-break-word text-[clamp(2.65rem,7vw,5.25rem)] font-bold leading-[1.05] tracking-tight">
            Hi, I'm <span className="text-accent-primary">Mayuri Patil</span>
          </h1>
          <p className="mt-5 text-2xl font-semibold text-text-primary">Full Stack Developer</p>
          <p className="mt-5 max-w-2xl leading-7 text-text-secondary">
            I'm an MCA student passionate about building responsive and user-friendly web applications. I enjoy working with React.js, JavaScript, Node.js and modern web technologies to turn ideas into real-world applications.
          </p>
          <p className="mt-7 inline-flex min-h-6 items-center gap-2 text-sm text-text-secondary">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent-primary" />
            Building with <span className="font-semibold text-accent-primary">{word}</span>
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-accent-primary px-5 py-3 text-sm font-semibold text-bg-primary transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-primary"
            >
              View My Projects <ArrowDown size={17} />
            </a>
            {resumeAvailable
              ? <a href="/assets/Mayuri_Patil_Resume.pdf" download="Mayuri_Patil_Resume.pdf" className="inline-flex items-center gap-2 rounded-lg border border-border-color bg-bg-secondary px-5 py-3 text-sm font-semibold text-text-primary transition-colors hover:border-accent-primary hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-primary"><Download size={17} /> Download Resume</a>
              : <a href="#contact" className="inline-flex items-center gap-2 rounded-lg border border-border-color bg-bg-secondary px-5 py-3 text-sm font-semibold text-text-primary transition-colors hover:border-accent-primary hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-primary"><Mail size={17} /> Request Resume</a>}
          </div>
          <div className="mt-5 flex justify-center gap-3">
            <SocialLink href="https://github.com/Mayurivpatil" label="GitHub"><GitHubMark /></SocialLink>
            <SocialLink href="https://www.linkedin.com/in/mayurivpatil2210/" label="LinkedIn"><LinkedInMark /></SocialLink>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
