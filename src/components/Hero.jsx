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
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-[72px]">
      <div className="absolute left-[-10%] top-20 h-72 w-72 rounded-full bg-baltic-blue-700/10 blur-[110px]" />
      <div className="absolute bottom-10 right-[-8%] h-80 w-80 rounded-full bg-vanilla-custard-700/8 blur-[120px]" />
      <div className="relative z-10 mx-auto flex w-full max-w-[1180px] justify-center px-5 py-16 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="flex w-full max-w-[780px] flex-col items-center text-center">
          <div className="mb-6 inline-flex max-w-full items-center justify-center gap-2 rounded-full border border-baltic-blue-400/25 bg-baltic-blue-500/10 px-4 py-2 text-sm text-baltic-blue-200"><Sparkles size={15} /> Open to learning and opportunities</div>
          <h1 className="break-words text-[clamp(2.65rem,7vw,5.25rem)] font-bold leading-[1.05] tracking-tight">Hi, I'm <span className="bg-gradient-to-r from-baltic-blue-300 via-baltic-blue-500 to-cream-400 bg-clip-text text-transparent sm:whitespace-nowrap">Mayuri Patil</span></h1>
          <p className="mt-5 text-2xl font-semibold text-cream-100">Full Stack Developer</p>
          <p className="mt-5 max-w-2xl leading-7 text-dry-sage-300">I'm an MCA student passionate about building responsive and user-friendly web applications. I enjoy working with React.js, JavaScript, Node.js and modern web technologies to turn ideas into real-world applications.</p>
          <div className="mt-7 flex min-h-8 items-center justify-center gap-2 text-sm text-dry-sage-300"><span className="h-2 w-2 animate-pulse rounded-full bg-baltic-blue-400" /> Building with <span className="font-semibold text-baltic-blue-300">{word}</span></div>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="#projects" className="inline-flex items-center gap-2 rounded-xl bg-baltic-blue-500 px-5 py-3 text-sm font-semibold text-dry-sage-950 shadow-[0_10px_35px_rgba(6,188,249,.16)] transition hover:-translate-y-0.5 hover:bg-baltic-blue-400">View My Projects <ArrowDown size={17} /></a>
            {resumeAvailable
              ? <a href="/assets/Mayuri_Patil_Resume.pdf" download="Mayuri_Patil_Resume.pdf" className="inline-flex items-center gap-2 rounded-xl border border-dry-sage-700/60 bg-dry-sage-900/70 px-5 py-3 text-sm font-semibold transition hover:border-baltic-blue-400/50 hover:bg-baltic-blue-500/10"><Download size={17} /> Download Resume</a>
              : <a href="#contact" className="inline-flex items-center gap-2 rounded-xl border border-dry-sage-700/60 bg-dry-sage-900/70 px-5 py-3 text-sm font-semibold transition hover:border-baltic-blue-400/50 hover:bg-baltic-blue-500/10"><Mail size={17} /> Request Resume</a>}
          </div>
          <div className="mt-5 flex justify-center gap-3"><SocialLink href="https://github.com/Mayurivpatil" label="GitHub"><GitHubMark /></SocialLink><SocialLink href="https://www.linkedin.com/in/mayurivpatil2210/" label="LinkedIn"><LinkedInMark /></SocialLink></div>
        </motion.div>
      </div>
    </section>
  )
}
