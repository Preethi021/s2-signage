import { NavLink } from 'react-router-dom'
import { ArrowRight, Award, Target, Users } from 'lucide-react'
import AboutSection from '../components/AboutSection'

const VALUES = [
  { icon: Target, title: 'Purposeful Design', desc: 'Every sign is designed to serve a clear function — clarity, direction, and brand recall.' },
  { icon: Award, title: 'Quality Craftsmanship', desc: 'We partner with trusted fabricators to ensure every installation is built to last.' },
  { icon: Users, title: 'Client Partnership', desc: 'We work closely with developers, architects and brand teams from concept to install.' },
]

export default function About() {
  return (
    <div>
      <section className="border-b border-white/10">
        <div className="container-x py-16 sm:py-20">
          <span className="eyebrow mb-4">Who We Are</span>
          <h1 className="heading-xl">
            Design First.
            <br />
            <span className="text-s2-yellow">Precision Always.</span>
          </h1>
        </div>
      </section>

      <AboutSection showCta={false} />

      <section className="border-b border-white/10 bg-s2-panel/40">
        <div className="container-x py-16 sm:py-20">
          <h2 className="heading-lg mb-10">
            What We <span className="text-s2-yellow">Stand For</span>
          </h2>
          <div className="grid gap-6 sm:grid-cols-3">
            {VALUES.map((v) => (
              <div key={v.title} className="border border-white/10 bg-s2-panel p-6">
                <v.icon className="mb-4 text-s2-yellow" size={26} />
                <h3 className="mb-2 text-sm font-bold uppercase tracking-wide">{v.title}</h3>
                <p className="text-sm leading-relaxed text-white/50">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="container-x flex flex-col items-center gap-6 py-16 text-center sm:py-24">
          <h2 className="heading-lg max-w-2xl">
            Let&apos;s design signage that works as hard as your <span className="text-s2-yellow">brand.</span>
          </h2>
          <NavLink to="/contact" className="btn-primary">
            Start a Project <ArrowRight size={16} />
          </NavLink>
        </div>
      </section>
    </div>
  )
}
