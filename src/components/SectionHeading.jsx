import { motion } from 'framer-motion'
import { reveal } from '../utils/motion'

export default function SectionHeading({ eyebrow, title, text, marginBottom = 'mb-12' }) {
  return (
    <motion.div {...reveal} className={`mx-auto ${marginBottom} max-w-2xl text-center`}>
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.28em] text-accent-primary">{eyebrow}</p>
      <h2 className="text-3xl font-bold text-text-primary md:text-4xl">{title}</h2>
      {text && <p className="mt-4 leading-7 text-text-secondary">{text}</p>}
    </motion.div>
  )
}
