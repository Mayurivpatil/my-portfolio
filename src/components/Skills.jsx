import { motion } from 'framer-motion'
import { Boxes, Database, GitBranch, KeyRound, Network } from 'lucide-react'
import { skills } from '../data/portfolio'
import SectionHeading from './SectionHeading'
import { reveal } from '../utils/motion'

const fallbackTechnologyIcons = {
  network: Network,
  key: KeyRound,
  gitBranch: GitBranch,
  boxes: Boxes,
  database: Database,
}

const technologyLogoColors = {
  C: '#A8B9CC',
  'C++': '#00599C',
  JavaScript: '#F7DF1E',
  HTML5: '#E34F26',
  CSS3: '#1572B6',
  'React.js': '#61DAFB',
  Bootstrap: '#7952B3',
  'Tailwind CSS': '#06B6D4',
  'Node.js': '#5FA04E',
  'Express.js': '#E6EDF3',
  MySQL: '#4479A1',
  Git: '#F05032',
  GitHub: '#F0F6FC',
  'Visual Studio Code': '#007ACC',
}

const technologyBrandColors = {
  blue: '#3B82F6',
  yellow: '#F7DF1E',
  orange: '#F97316',
  cyan: '#06B6D4',
  violet: '#8B5CF6',
  green: '#22C55E',
  slate: '#94A3B8',
  fuchsia: '#D946EF',
}

function TechnologyPill({ technology }) {
  const FallbackIcon = technology.icon ? fallbackTechnologyIcons[technology.icon] : null

  return (
    <li
      className="skill-pill flex min-h-10 max-w-full min-w-0 items-center gap-2 rounded-full border px-3 py-2 text-xs font-semibold leading-5 text-text-primary sm:text-sm"
    >
      {technology.logo ? (
        <span
          aria-hidden="true"
          className="h-5 w-5 shrink-0 bg-current"
          style={{
            backgroundColor: technologyLogoColors[technology.name],
            maskImage: `url("${technology.logo}")`,
            maskPosition: 'center',
            maskRepeat: 'no-repeat',
            maskSize: 'contain',
            WebkitMaskImage: `url("${technology.logo}")`,
            WebkitMaskPosition: 'center',
            WebkitMaskRepeat: 'no-repeat',
            WebkitMaskSize: 'contain',
          }}
        />
      ) : (
        FallbackIcon && <FallbackIcon size={18} strokeWidth={1.8} style={{ color: technologyBrandColors[technology.brand] }} aria-hidden="true" />
      )}
      <span className="min-w-0">{technology.name}</span>
    </li>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="border-t border-border-color bg-bg-secondary/25 px-5 py-24 lg:px-8">
      <div className="mx-auto max-w-295">
        <SectionHeading
          eyebrow="My toolkit"
          title="Technical Skills"
          text="Technologies and tools I work with"
          marginBottom="mb-10"
        />
        <motion.ul
          {...reveal}
          className="flex flex-wrap justify-center gap-3 sm:gap-4"
          aria-label="Technology skills"
        >
          {skills.map(technology => (
            <TechnologyPill key={technology.name} technology={technology} />
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
