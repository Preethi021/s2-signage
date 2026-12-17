import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { fetchClients, fetchProjects, fetchTestimonials } from '../lib/data'
import type { ClientLogo, Project, Testimonial } from '../types'
import { SERVICES, STATS } from '../data/site'
import AboutSection from '../components/AboutSection'
import FeaturedProjectCard from '../components/FeaturedProjectCard'
import ProjectModal from '../components/ProjectModal'
import ServiceCard from '../components/ServiceCard'
import TestimonialCard from '../components/TestimonialCard'

export default function Home() {
  const [projects, setProjects] = useState<Project[]>([])
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])
  const [clients, setClients] = useState<ClientLogo[]>([])
  const [active, setActive] = useState<Project | null>(null)

  useEffect(() => {
    fetchProjects().then((all) => {
      const featured = all.filter((p) => p.featured)
      setProjects((featured.length ? featured : all).slice(0, 3))
    })
    fetchTestimonials().then((t) => setTestimonials(t.slice(0, 4)))
    fetchClients().then(setClients)
  }, [])

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(242,183,5,0.10),transparent_55%)]" />
        <div className="container-x relative grid gap-12 py-16 sm:py-24 lg:grid-cols-[1fr_auto] lg:items-center lg:py-32">
          <div>
            <span className="eyebrow mb-6">Premium Signage &amp; Branding</span>
            <h1 className="heading-xl">
              Creative
              <br />
              <span className="text-s2-yellow">Signage,</span>
              <br />
              Terrace Signages &amp; Wayfinding
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/60">
              Innovative and professional signage solutions for commercial, residential and
              corporate projects across India.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <NavLink to="/projects" className="btn-primary">
                View Projects <ArrowRight size={16} />
              </NavLink>
              <NavLink to="/contact" className="btn-outline">
                Contact Us
              </NavLink>
            </div>
          </div>

          <div className="flex gap-8 lg:flex-col lg:gap-10 lg:pl-10 lg:border-l lg:border-white/10">
            {STATS.map((s) => (
              <div key={s.label}>
                <p className="font-display text-3xl text-s2-yellow sm:text-4xl">{s.value}</p>
                <p className="text-xs uppercase tracking-widest2 text-white/40">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="border-b border-white/10 bg-s2-panel/40">
        <div className="container-x py-16 sm:py-20">
          <div className="mb-10 text-center">
            <span className="eyebrow mx-auto mb-4 w-fit">What We Do</span>
            <h2 className="heading-lg">
              Our <span className="text-s2-yellow">Services</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm text-white/60">
              Specialists in <strong className="text-white">Internal Signages</strong>,{' '}
              <strong className="text-white">Terrace Signages</strong> and{' '}
              <strong className="text-white">Wayfinding Systems</strong>.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {SERVICES.filter((s) => s.highlight).map((s) => (
              <ServiceCard key={s.title} service={s} large />
            ))}
          </div>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {SERVICES.filter((s) => !s.highlight).map((s) => (
              <ServiceCard key={s.title} service={s} />
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <AboutSection />

      {/* FEATURED PROJECTS */}
      <section className="border-b border-white/10">
        <div className="container-x py-16 sm:py-20">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="eyebrow mb-4">Portfolio Highlights</span>
              <h2 className="heading-lg mb-4">
                Our Featured <br />
                <span className="text-s2-yellow">Projects</span>
              </h2>
              <p className="text-sm leading-relaxed text-white/60 sm:text-base">
                <strong className="text-white">One consultancy, 50+ projects.</strong> Through S2 Signage
                Design Consultancy we have delivered wayfinding, internal and terrace signage for
                some of Hyderabad&apos;s leading developers — here are a few highlights.
              </p>
            </div>
            <NavLink to="/projects" className="btn-outline">
              View All Projects <ArrowRight size={16} />
            </NavLink>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => (
              <FeaturedProjectCard key={p.id} project={p} onPreview={setActive} />
            ))}
          </div>
        </div>
      </section>

      {/* CLIENTS */}
      <section className="border-b border-white/10">
        <div className="container-x py-16 text-center sm:py-20">
          <span className="eyebrow mx-auto mb-4 w-fit">Trusted By</span>
          <h2 className="heading-lg mb-10">
            Our <span className="text-s2-yellow">Clients</span>
          </h2>
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3">
            {clients.map((c) => (
              <div key={c.id} className="border border-white/10 py-6 text-sm font-bold uppercase tracking-wide text-white/50">
                {c.name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS (shown only once real reviews are added in Admin) */}
      {testimonials.length > 0 && (
      <section className="border-b border-white/10 bg-s2-panel/40">
        <div className="container-x py-16 sm:py-20">
          <span className="eyebrow mb-4">Client Reviews</span>
          <h2 className="heading-lg mb-10">
            What Clients <span className="text-s2-yellow">Say</span>
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {testimonials.map((t) => (
              <TestimonialCard key={t.id} {...t} />
            ))}
          </div>
        </div>
      </section>
      )}

      {/* CTA */}
      <section>
        <div className="container-x flex flex-col items-center gap-6 py-16 text-center sm:py-24">
          <h2 className="heading-lg max-w-2xl">
            Ready to build a signage system that speaks for your <span className="text-s2-yellow">brand?</span>
          </h2>
          <NavLink to="/contact" className="btn-primary">
            Get In Touch <ArrowRight size={16} />
          </NavLink>
        </div>
      </section>

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </div>
  )
}
