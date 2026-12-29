import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown, ExternalLink } from 'lucide-react'
import { projects } from '../data/portfolio'
import SectionHeading from './SectionHeading'
import { GitHubMark } from './SocialLinks'
import { reveal } from '../utils/motion'

export default function Projects() {
  const [open, setOpen] = useState(null)

  return (
    <section id="projects" className="border-t border-border-color px-5 py-24 lg:px-8">
      <div className="mx-auto max-w-295">
        <SectionHeading
          eyebrow="Selected work"
          title="Featured Projects"
          text="A selection of full-stack and frontend projects built to practice real-world development workflows."
        />
        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project, index) => {
            const detailsId = `project-details-${index}`
            const isOpen = open === detailsId

            return (
              <motion.article
                {...reveal}
                transition={{ ...reveal.transition, delay: (index % 2) * 0.08 }}
                key={project.title}
                className={`group flex h-full min-w-0 flex-col rounded-2xl border bg-bg-secondary p-5 transition-colors duration-200 hover:border-accent-primary/60 sm:p-6 ${project.featured ? 'border-accent-primary/35' : 'border-border-color'}`}
              >
                <div className="mb-2 flex items-start justify-between gap-3">
                  <h3 className="project-title min-w-0 text-xl font-bold">{project.title}</h3>
                  {project.featured && <span className="shrink-0 rounded-md border border-accent-primary/25 bg-accent-primary/5 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-text-secondary">Featured</span>}
                </div>
                <p className="mt-2 min-h-18 leading-7 text-text-secondary">{project.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.slice(0, 5).map(item => (
                    <span key={item} className="rounded-md border border-border-color/70 bg-bg-primary px-2.5 py-1 text-xs text-text-secondary">{item}</span>
                  ))}
                  {project.technologies.length > 5 && <span className="px-1 py-1 text-xs text-text-muted">+{project.technologies.length - 5}</span>}
                </div>
                <ul id={detailsId} hidden={!isOpen} className="mt-5 grid gap-x-4 gap-y-2.5 text-sm text-text-secondary md:grid-cols-2">
                  {project.features.map(feature => (
                    <li key={feature} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-sm bg-accent-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap gap-3 pt-6">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${project.title} GitHub repository`}
                    className="inline-flex items-center gap-2 rounded-lg border border-border-color px-3 py-2 text-sm transition-colors hover:border-accent-primary hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-accent-primary"
                  >
                    <GitHubMark size={15} /> GitHub
                  </a>
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} live demo`}
                      className="inline-flex items-center gap-2 rounded-lg border border-border-color px-3 py-2 text-sm transition-colors hover:border-accent-primary hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-accent-primary"
                    >
                      Live Demo <ExternalLink size={15} />
                    </a>
                  )}
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={detailsId}
                    onClick={() => setOpen(isOpen ? null : detailsId)}
                    className="group/details ml-auto inline-flex min-h-10 items-center gap-1 rounded-lg border border-transparent px-2 text-sm text-accent-primary transition-all duration-200 hover:border-accent-primary/30 hover:bg-accent-primary/5 hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-accent-primary"
                  >
                    {isOpen ? 'Hide Details' : 'View Details'}
                    <ChevronDown size={15} className={`transition-transform duration-200 group-hover/details:translate-y-0.5 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
