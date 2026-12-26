import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown, ExternalLink } from 'lucide-react'
import { projects } from '../data/portfolio'
import SectionHeading from './SectionHeading'
import { GitHubMark } from './SocialLinks'
import { reveal } from '../utils/motion'

export default function Projects() {
  const [open, setOpen] = useState(null)

  return <section id="projects" className="border-t border-dry-sage-700/40 px-5 py-24 lg:px-8"><div className="mx-auto max-w-[1180px]"><SectionHeading eyebrow="Selected work" title="Featured Projects" text="A selection of full-stack and frontend projects built to practice real-world development workflows." /><div className="grid gap-6 md:grid-cols-2">{projects.map((project, index) => {
    const detailsId = `project-details-${index}`
    return <motion.article {...reveal} transition={{ ...reveal.transition, delay: (index % 2) * 0.08 }} key={project.title} className={`group flex h-full min-w-0 flex-col rounded-2xl border bg-dry-sage-900 p-5 transition-colors duration-200 hover:border-baltic-blue-400/35 sm:p-6 ${project.featured ? 'border-vanilla-custard-400/25 shadow-[0_8px_32px_rgba(201,208,98,.06)]' : 'border-dry-sage-700/45'}`}>
      <div className="mb-2 flex items-start justify-between gap-3">
        <h3 className="project-title min-w-0 text-xl font-bold text-cream-50">{project.title}</h3>
        {project.featured && <span className="shrink-0 rounded-full border border-vanilla-custard-400/20 bg-vanilla-custard-500/5 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-cream-200/80">Featured</span>}
      </div>
        <p className="mt-2 min-h-[4.5rem] leading-7 text-dry-sage-300">{project.description}</p>
        <div className="mt-4 flex flex-wrap gap-2">{project.technologies.slice(0, 5).map(item => <span key={item} className="rounded-md bg-dry-sage-800/70 px-2.5 py-1 text-xs text-cream-100">{item}</span>)}{project.technologies.length > 5 && <span className="px-1 py-1 text-xs text-dry-sage-400">+{project.technologies.length - 5}</span>}</div>
        <ul id={detailsId} hidden={open !== project.title} className="mt-5 grid gap-x-4 gap-y-2.5 text-sm text-dry-sage-300 md:grid-cols-2">{project.features.map(feature => <li key={feature} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-baltic-blue-400" />{feature}</li>)}</ul>
        <div className="mt-auto flex flex-wrap gap-3 pt-6">
          <a href={project.github} target="_blank" rel="noreferrer" aria-label={`${project.title} GitHub repository`} className="inline-flex items-center gap-2 rounded-lg border border-dry-sage-700/60 px-3 py-2 text-sm transition hover:border-baltic-blue-400/50"><GitHubMark size={15} /> GitHub</a>
          {project.live && <a href={project.live} target="_blank" rel="noreferrer" aria-label={`${project.title} live demo`} className="inline-flex items-center gap-2 rounded-lg border border-dry-sage-700/60 px-3 py-2 text-sm transition hover:border-baltic-blue-400/50">Live Demo <ExternalLink size={15} /></a>}
          <button type="button" aria-expanded={open === project.title} aria-controls={detailsId} onClick={() => setOpen(open === project.title ? null : project.title)} className="ml-auto inline-flex min-h-10 items-center gap-1 rounded px-2 text-sm text-baltic-blue-300 transition hover:text-baltic-blue-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-baltic-blue-400">{open === project.title ? 'Hide Details' : 'View Details'} <ChevronDown size={15} className={`transition-transform ${open === project.title ? 'rotate-180' : ''}`} /></button>
        </div>
    </motion.article>
  })}</div></div></section>
}
