import { motion } from 'framer-motion'
import { reveal } from '../utils/motion'

export default function SectionHeading({ eyebrow, title, text, marginBottom = 'mb-12' }) {
  return <motion.div {...reveal} className={`mx-auto ${marginBottom} max-w-2xl text-center`}><p className="mb-3 text-xs font-bold uppercase tracking-[0.28em] text-baltic-blue-400">{eyebrow}</p><h2 className="text-3xl font-bold md:text-4xl">{title}</h2>{text && <p className="mt-4 leading-7 text-dry-sage-300">{text}</p>}</motion.div>
}
