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
    <header onKeyDown={event => {
      if (event.key === 'Escape' && open) {
        setOpen(false)
        menuButtonRef.current?.focus()
      }
    }} className="fixed inset-x-0 top-0 z-50 border-b border-dry-sage-700/40 bg-dry-sage-950/85 backdrop-blur-xl">
      <nav className="mx-auto flex h-[72px] max-w-[1180px] items-center justify-between px-5 lg:px-8" aria-label="Main navigation">
        <a href="#home" className="text-lg font-bold tracking-tight">
          Mayuri <span className="text-cream-400">Patil</span>
        </a>
        <div className="hidden items-center gap-1 md:flex">
          {navItems.map(item => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setOpen(false)} className={`rounded-full px-3 py-2 text-sm transition ${active === item.toLowerCase() ? 'bg-baltic-blue-500/15 text-baltic-blue-300' : 'text-dry-sage-300 hover:text-cream-50'}`}>{item}</a>
          ))}
        </div>
        <button ref={menuButtonRef} type="button" className="grid h-10 w-10 place-items-center rounded-lg border border-dry-sage-700/60 md:hidden" onClick={() => setOpen(!open)} aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="mobile-navigation">{open ? <X size={20} /> : <Menu size={20} />}</button>
      </nav>
      <div id="mobile-navigation" hidden={!open} className="border-t border-dry-sage-700/40 bg-dry-sage-950 px-5 py-4 md:hidden">{navItems.map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-3 text-sm text-cream-100 hover:bg-dry-sage-800/50">{item}</a>)}</div>
    </header>
  )
}
