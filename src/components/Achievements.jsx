import { motion } from 'framer-motion'
import { Award, Calendar, Code2, Trophy } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { reveal } from '../utils/motion'

export default function Achievements() {
  const items = [
    ['Second Rank', 'C Programming Contest', 'Indira College, Malegaon', 'December 2025', Trophy],
    ['Third Place', 'Code Corner Competition', 'e-Merge 2022–23, K. K. Wagh College', 'February 2023', Award],
    ['Participant', 'BYTE THE BUG (Python Competition)', 'GYAN MANTHAN 2025, Royal College', '2025', Code2],
  ]
  const certifications = [
    ['Adobe University Hackathon', 'Adobe and Unstop', 'August 2026'],
    ['Cybersecurity Concepts', '2 Days Bootcamp · DSCI Advanced Cyber Skill Centre, Mumbai', 'July 2026'],
  ]
  const cardHover = 'transition-colors duration-200 hover:border-accent-primary/60'

  return (
    <section id="achievements" className="border-t border-border-color bg-bg-secondary/25 px-5 py-24 lg:px-8">
      <div className="mx-auto max-w-295">
        <SectionHeading eyebrow="Recognition" title="Achievements & Certifications" />
        <h3 className="mb-4 text-lg font-semibold">Achievements &amp; Competitions</h3>
        <div className="grid items-stretch gap-5 sm:grid-cols-2 md:grid-cols-3">
          {items.map(([rank, title, place, date, Icon]) => (
            <motion.div
              {...reveal}
              key={title}
              className={`h-full rounded-2xl border border-border-color bg-bg-secondary p-6 ${cardHover}`}
            >
              <div className="mb-5 grid h-11 w-11 place-items-center rounded-lg border border-accent-primary/20 bg-accent-primary/5 text-accent-primary"><Icon size={20} /></div>
              <p className="text-sm font-bold text-accent-primary">{rank}</p>
              <h4 className="mt-2 text-base font-bold leading-snug text-text-primary">{title}</h4>
              <p className="mt-3 text-sm leading-6 text-text-secondary">{place}</p>
              <p className="mt-4 flex items-center gap-2 text-xs text-text-muted"><Calendar size={13} /> {date}</p>
            </motion.div>
          ))}
        </div>
        <h3 className="mb-4 mt-8 text-lg font-semibold">Certifications &amp; Programs</h3>
        <div className="grid items-stretch gap-5 md:grid-cols-2">
          {certifications.map(([title, org, date]) => (
            <motion.div
              {...reveal}
              key={title}
              className={`flex h-full min-w-0 items-start gap-4 rounded-2xl border border-border-color bg-bg-secondary p-6 ${cardHover}`}
            >
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-accent-primary/20 bg-accent-primary/5 text-accent-primary"><Award size={18} /></div>
              <div className="min-w-0">
                <p className="text-base font-bold leading-snug text-accent-primary">{title}</p>
                <p className="mt-2 text-sm text-text-secondary">{org}</p>
                <p className="mt-2 text-xs text-text-muted">{date}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
