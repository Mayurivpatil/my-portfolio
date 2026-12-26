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

function TechnologyPill({ technology }) {
  const FallbackIcon = technology.icon ? fallbackTechnologyIcons[technology.icon] : null

  return (
    <li className="group flex h-28 w-36 shrink-0 flex-col items-center justify-center gap-2 rounded-2xl border border-dry-sage-700/45 bg-dry-sage-900 px-2 text-center text-sm font-semibold text-cream-50 transition duration-200 hover:border-baltic-blue-400/50 hover:bg-dry-sage-800/70 hover:shadow-[0_0_16px_rgba(6,188,249,.12)]">
      <span className="grid h-11 w-11 shrink-0 place-items-center">
        {technology.logo ? (
          <span
            aria-hidden="true"
            className="h-9 w-9 bg-current transition-transform duration-200 group-hover:scale-110"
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
          FallbackIcon && <FallbackIcon size={34} strokeWidth={1.8} className="text-baltic-blue-300 transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
        )}
      </span>
      <span className="max-w-full whitespace-normal leading-4">{technology.name}</span>
    </li>
  )
}

export default function Skills() {
  const renderSkills = (isDuplicate = false) => (
    <ul className="skills-marquee-group" aria-label={isDuplicate ? undefined : 'Technology skills'} aria-hidden={isDuplicate || undefined}>
      {skills.map(technology => (
        <TechnologyPill key={technology.name} technology={technology} />
      ))}
    </ul>
  )

  return (
    <section id="skills" className="border-t border-dry-sage-700/40 bg-dry-sage-900/45 px-5 py-24 lg:px-8">
      <div className="mx-auto max-w-[1180px]">
        <SectionHeading
          eyebrow="My toolkit"
          title="Technical Skills"
          text="Technologies and tools I work with"
          marginBottom="mb-10"
        />
        <motion.div
          {...reveal}
          className="skills-marquee-space w-full"
        >
          <div className="skills-marquee h-32 w-full" role="region" aria-label="Scrolling technology skills" tabIndex={0}>
            <div className="skills-marquee-track">
              {renderSkills()}
              {renderSkills(true)}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
