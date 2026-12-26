import { motion } from 'framer-motion'
import { reveal } from '../utils/motion'

export default function About() {
  return <section id="about" className="border-t border-dry-sage-700/40 px-5 py-24 lg:px-8"><div className="mx-auto grid max-w-[1180px] items-center gap-10 md:grid-cols-[minmax(0,.82fr)_minmax(0,1.18fr)] md:gap-12">
    <motion.figure {...reveal} className="group mx-auto w-full max-w-[340px] md:mx-0">
      <div className="rounded-[22px] bg-gradient-to-br from-baltic-blue-300 via-baltic-blue-500 to-vanilla-custard-400 p-[2px] shadow-[0_0_30px_rgba(6,188,249,.14)]">
        <img src="/assets/mayuri-profile.jpg" alt="Mayuri Patil - Full Stack Developer" loading="lazy" decoding="async" className="aspect-[4/5] w-full rounded-[20px] object-cover object-[50%_32%] transition-transform duration-300 group-hover:scale-[1.015]" />
      </div>
    </motion.figure>
    <div className="mx-auto w-full max-w-[720px]">
      <motion.div {...reveal} className="mb-6 text-center md:text-left"><p className="mb-3 text-xs font-bold uppercase tracking-[0.28em] text-baltic-blue-400">Get to know me</p><h2 className="text-3xl font-bold md:text-4xl">About Me</h2></motion.div>
      <motion.div {...reveal} className="rounded-2xl border border-dry-sage-700/45 bg-dry-sage-900/70 p-7 text-center leading-8 text-cream-100 md:p-9 md:text-left"><p>I'm currently pursuing my Master of Computer Applications (MCA) at SNDT Women's University, Mumbai. I have a strong interest in full-stack web development and enjoy building practical applications using modern technologies.</p><p className="mt-5">I have worked on projects involving React.js, Node.js, Express.js, MySQL and REST APIs. Through these projects, I have developed an understanding of frontend development, backend integration, authentication and database management.</p><p className="mt-5">I am continuously improving my programming skills, learning new technologies and looking for opportunities to grow as a developer.</p></motion.div>
    </div>
  </div></section>
}
