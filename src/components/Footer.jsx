import { useEffect, useState } from 'react'
import { ArrowUp, Mail } from 'lucide-react'
import { GitHubMark, LinkedInMark } from './SocialLinks'

const currentYear = new Date().getFullYear()

export default function Footer() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <footer className="border-t border-border-color px-5 py-8 lg:px-8">
        <div className="mx-auto flex max-w-295 flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
          <div>
            <p className="font-bold text-accent-primary">Mayuri Patil</p>
            <p className="mt-1 text-sm text-text-muted">Full Stack Developer</p>
          </div>
          <div className="flex gap-4">
            <a href="https://github.com/Mayurivpatil" target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub" className="text-text-muted transition-colors hover:text-accent-primary focus-visible:outline-2 focus-visible:outline-accent-primary"><GitHubMark size={18} /></a>
            <a href="https://www.linkedin.com/in/mayurivpatil2210/" target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn" className="text-text-muted transition-colors hover:text-accent-primary focus-visible:outline-2 focus-visible:outline-accent-primary"><LinkedInMark size={18} /></a>
            <a href="#contact" aria-label="Email" title="Email" className="text-text-muted transition-colors hover:text-accent-primary focus-visible:outline-2 focus-visible:outline-accent-primary"><Mail size={18} /></a>
          </div>
          <p className="text-sm text-text-muted">© {currentYear} Mayuri Patil</p>
        </div>
      </footer>
      {visible && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="fixed bottom-5 right-5 z-40 grid h-11 w-11 place-items-center rounded-lg border border-border-color bg-bg-secondary text-accent-primary transition-colors hover:border-accent-primary hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-accent-primary"
        >
          <ArrowUp size={18} />
        </button>
      )}
    </>
  )
}
