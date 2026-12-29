import { motion } from 'framer-motion'
import { GraduationCap, MapPin } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { reveal } from '../utils/motion'

export default function Education() {
  const edu = [
    ['Master of Computer Applications (MCA)', "SNDT Women's University, Mumbai", '2025 – Present'],
    ['Bachelor of Business Administration in Computer Application (BBA-CA)', 'K. K. Wagh Arts, Commerce, Science and Computer Science College, Nashik', '2022 – 2025'],
  ]

  return (
    <section id="education" className="border-t border-border-color px-5 py-24 lg:px-8">
      <div className="mx-auto max-w-225">
        <SectionHeading eyebrow="Academic journey" title="Education" />
        <div className="relative space-y-5 before:absolute before:left-4.75 before:top-6 before:h-[calc(100%-48px)] before:w-px before:bg-border-color">
          {edu.map(([degree, place, date]) => (
            <motion.div {...reveal} key={degree} className="relative pl-14">
              <span className="absolute left-0 top-1 grid h-10 w-10 place-items-center rounded-xl border border-border-color bg-bg-primary text-accent-primary">
                <GraduationCap size={18} />
              </span>
              <div className="rounded-2xl border border-border-color bg-bg-secondary p-5 transition-colors duration-200 hover:border-accent-primary/60 sm:p-6">
                <div className="flex flex-col justify-between gap-3 sm:flex-row">
                  <div className="min-w-0">
                    <h3 className="font-semibold text-accent-primary">{degree}</h3>
                    <p className="mt-2 flex min-w-0 items-start gap-2 text-sm text-text-secondary">
                      <MapPin size={14} className="mt-0.5 shrink-0" />
                      <span className="wrap-break-word">{place}</span>
                    </p>
                  </div>
                  <span className="h-fit shrink-0 rounded-lg border border-border-color bg-bg-primary px-3 py-1 text-xs text-text-secondary">
                    {date}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
