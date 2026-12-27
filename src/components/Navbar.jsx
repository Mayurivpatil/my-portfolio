import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'

const navItems = ['Home', 'About', 'Skills', 'Projects', 'Achievements', 'Education', 'Contact']

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const menuButtonRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => entry.isIntersecting && setActive(entry.target.id))
    }, { rootMargin: '-35% 0px -55%' })
    navItems.forEach(item => { const el = document.getElementById(item.toLowerCase()); if (el) observer.observe(el) })
    return () => observer.disconnect()
  }, [])

  return (
    <header
      onKeyDown={event => {
        if (event.key === 'Escape' && open) {
          setOpen(false)
          menuButtonRef.current?.focus()
        }
      }}
      className="fixed inset-x-0 top-0 z-50 border-b border-border-color/70 bg-bg-primary/90 backdrop-blur-md"
    >
      <nav className="mx-auto flex h-18 max-w-295 items-center justify-between px-5 lg:px-8" aria-label="Main navigation">
        <a href="#home" className="text-lg font-bold tracking-tight text-text-primary">
          Mayuri <span className="text-accent-primary">Patil</span>
        </a>
        <div className="hidden items-center gap-1 md:flex">
          {navItems.map(item => {
            const id = item.toLowerCase()
            return (
              <a
                key={item}
                href={`#${id}`}
                aria-current={active === id ? 'location' : undefined}
                className={`rounded-lg px-3 py-2 text-sm transition-colors ${active === id ? 'bg-accent-primary/10 text-accent-primary' : 'text-text-secondary hover:text-text-primary'}`}
              >
                {item}
              </a>
            )
          })}
        </div>
        <button
          ref={menuButtonRef}
          type="button"
          className="grid h-10 w-10 place-items-center rounded-lg border border-border-color text-text-secondary transition-colors hover:border-accent-primary hover:text-accent-primary md:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>
      <div id="mobile-navigation" hidden={!open} className="border-t border-border-color bg-bg-primary px-5 py-4 md:hidden">
        {navItems.map(item => {
          const id = item.toLowerCase()
          return (
            <a
              key={item}
              href={`#${id}`}
              aria-current={active === id ? 'location' : undefined}
              onClick={() => setOpen(false)}
              className={`mb-1 block rounded-lg px-3 py-3 text-sm transition-colors ${active === id ? 'bg-accent-primary/10 text-accent-primary' : 'text-text-secondary hover:bg-bg-secondary hover:text-text-primary'}`}
            >
              {item}
            </a>
          )
        })}
      </div>
    </header>
  )
}
