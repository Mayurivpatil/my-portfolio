import { motion } from 'framer-motion'
import { GraduationCap, MapPin } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { reveal } from '../utils/motion'

export default function Education() {
  const edu = [
    ['Master of Computer Applications (MCA)', "SNDT Women's University, Mumbai", '2025 – Present'],
    ['Bachelor of Business Administration in Computer Application (BBA-CA)', 'K. K. Wagh Arts, Commerce, Science and Computer Science College, Nashik', '2022 – 2025'],
  ]

  return <section id="education" className="border-t border-dry-sage-700/40 px-5 py-24 lg:px-8"><div className="mx-auto max-w-[900px]"><SectionHeading eyebrow="Academic journey" title="Education" /><div className="relative space-y-5 before:absolute before:left-[19px] before:top-6 before:h-[calc(100%-48px)] before:w-px before:bg-dry-sage-700/60">{edu.map(([degree, place, date]) => <motion.div {...reveal} key={degree} className="relative pl-14"><span className="absolute left-0 top-1 grid h-10 w-10 place-items-center rounded-full border border-baltic-blue-400/25 bg-dry-sage-900 text-baltic-blue-400"><GraduationCap size={18} /></span><div className="rounded-2xl border border-dry-sage-700/45 bg-dry-sage-900/70 p-6 transition-colors duration-200 hover:border-baltic-blue-400/35"><div className="flex flex-col justify-between gap-3 sm:flex-row"><div className="min-w-0"><h3 className="font-semibold">{degree}</h3><p className="mt-2 flex items-center gap-2 text-sm text-dry-sage-300"><MapPin size={14} /> {place}</p></div><span className="h-fit shrink-0 rounded-full border border-vanilla-custard-400/20 bg-vanilla-custard-500/10 px-3 py-1 text-xs text-cream-200">{date}</span></div></div></motion.div>)}</div></div></section>
}
