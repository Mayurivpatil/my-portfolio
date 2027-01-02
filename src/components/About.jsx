import { motion } from 'framer-motion'
import { reveal } from '../utils/motion'

export default function About() {
  return <section id="about" className="border-t border-border-color px-5 py-24 lg:px-8"><div className="mx-auto grid max-w-295 items-center gap-10 md:grid-cols-[minmax(0,.82fr)_minmax(0,1.18fr)] md:gap-12">
    <motion.figure {...reveal} className="group mx-auto w-full max-w-85 md:mx-0">
      <div className="about-profile-frame">
        <img src="/assets/mayuri-profile.jpeg" alt="Mayuri Patil - Full Stack Developer" loading="lazy" decoding="async" className="aspect-4/5 w-full rounded-[20px] object-cover object-[50%_32%] transition-transform duration-300 group-hover:scale-[1.015]" />
      </div>
    </motion.figure>
    <div className="mx-auto w-full max-w-180">
      <motion.div {...reveal} className="mb-6 text-center md:text-left"><p className="mb-3 text-xs font-bold uppercase tracking-[0.28em] text-accent-primary">Get to know me</p><h2 className="text-3xl font-bold text-text-primary md:text-4xl">About Me</h2></motion.div>
      <motion.div {...reveal} className="rounded-2xl border border-border-color bg-bg-secondary p-7 text-center leading-8 text-text-secondary md:p-9 md:text-left"><p>I'm currently pursuing my Master of Computer Applications (MCA) at SNDT Women's University, Mumbai. I have a strong interest in full-stack web development and enjoy building practical applications using modern technologies.</p><p className="mt-5">I have worked on projects involving React.js, Node.js, Express.js, MySQL and REST APIs. Through these projects, I have developed an understanding of frontend development, backend integration, authentication and database management.</p><p className="mt-5">I am continuously improving my programming skills, learning new technologies and looking for opportunities to grow as a developer.</p></motion.div>
    </div>
  </div></section>
}
