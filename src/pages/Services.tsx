import { NavLink } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { SERVICES } from '../data/site'
import ServiceCard from '../components/ServiceCard'

export default function Services() {
  return (
    <div>
      <section className="border-b border-white/10">
        <div className="container-x py-16 sm:py-20">
          <span className="eyebrow mb-4">What We Do</span>
          <h1 className="heading-xl">
            Signage <span className="text-s2-yellow">Services</span>
          </h1>
          <p className="mt-6 max-w-xl text-sm leading-relaxed text-white/60">
            From a single directory sign to a full campus wayfinding rollout, we handle design,
            documentation and coordination with fabricators end-to-end.
          </p>
        </div>
      </section>

      <section className="border-b border-white/10 bg-s2-panel/40">
        <div className="container-x py-16 sm:py-20">
          <h2 className="mb-2 font-display text-2xl uppercase tracking-wide">Core Services</h2>
          <p className="mb-8 text-sm text-white/50">Hover or tap a service to see the full scope.</p>
          <div className="grid gap-6 md:grid-cols-3">
            {SERVICES.filter((s) => s.highlight).map((s) => (
              <ServiceCard key={s.title} service={s} large />
            ))}
          </div>
          <h2 className="mb-8 mt-16 font-display text-2xl uppercase tracking-wide">Also Offered</h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {SERVICES.filter((s) => !s.highlight).map((s) => (
              <ServiceCard key={s.title} service={s} />
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="container-x flex flex-col items-center gap-6 py-16 text-center sm:py-24">
          <h2 className="heading-lg max-w-2xl">
            Tell us about your <span className="text-s2-yellow">project</span>
          </h2>
          <NavLink to="/contact" className="btn-primary">
            Request a Consultation <ArrowRight size={16} />
          </NavLink>
        </div>
      </section>
    </div>
  )
}
