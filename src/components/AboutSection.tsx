import { NavLink } from 'react-router-dom'
import {
  ArrowRight,
  BadgeCheck,
  ClipboardList,
  Compass,
  FileText,
  Map,
  PenTool,
  Phone,
} from 'lucide-react'
import { toTel } from '../data/site'
import { useSiteSettings } from '../context/SiteSettingsContext'

const FEATURES = [
  { icon: PenTool, label: 'Signage Design Consultancy' },
  { icon: Compass, label: 'Wayfinding & Navigation Design' },
  { icon: BadgeCheck, label: 'Brand Integrated Signage Design' },
  { icon: Map, label: 'Signage Planning & Mapping' },
  { icon: FileText, label: 'Production Drawings' },
  { icon: ClipboardList, label: 'Design Presentation & Documentation' },
]

export default function AboutSection({ showCta = true }: { showCta?: boolean }) {
  const { settings } = useSiteSettings()
  return (
    <section className="border-b border-white/10">
      <div className="container-x grid gap-12 py-16 sm:py-20 lg:grid-cols-2 lg:items-center">
        <div>
          <span className="eyebrow mb-4">About Us</span>
          <h2 className="heading-lg mb-6">
            About S2 Signage
            <br />
            <span className="text-s2-yellow">Design Consultancy</span>
          </h2>
          <p className="mb-4 text-sm leading-relaxed text-white/70 sm:text-base">
            S2 Signage Design Consultancy is a premium signage design studio dedicated to creating
            intelligent signage systems and wayfinding solutions.
          </p>
          <p className="mb-6 text-sm leading-relaxed text-white/70 sm:text-base">
            We specialize in signage planning, internal and terrace signages, branding integration,
            production-ready artwork, and detailed design documentation for commercial,
            residential, healthcare, retail, hospitality and corporate projects.
          </p>

          <div className="mb-8 border-l-2 border-s2-yellow pl-5">
            <p className="mb-1 font-display text-2xl tracking-wide text-s2-yellow">
              Design First. Precision Always.
            </p>
            <p className="text-sm leading-relaxed text-white/60">
              We transform ideas into professionally engineered signage designs that
              manufacturers can build with confidence.
            </p>
          </div>

          <div className="mb-8 grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-3">
            {FEATURES.map((f) => (
              <div key={f.label} className="flex items-start gap-2.5">
                <f.icon size={20} className="mt-0.5 shrink-0 text-s2-yellow" />
                <span className="text-[11px] font-semibold uppercase leading-snug tracking-wider text-white/70">
                  {f.label}
                </span>
              </div>
            ))}
          </div>

          {/* Founders — highlighted */}
          <div className="grid gap-4 sm:grid-cols-2">
            {settings.contacts.map((c) => (
              <div
                key={c.name}
                className="relative overflow-hidden border border-s2-yellow/50 bg-gradient-to-br from-s2-yellow/15 to-transparent p-5"
              >
                <span className="absolute left-0 top-0 h-full w-1 bg-s2-yellow" />
                <p className="font-display text-3xl uppercase tracking-wide text-white">{c.name}</p>
                <p className="mb-3 text-xs font-extrabold uppercase tracking-widest2 text-s2-yellow">
                  {c.role}
                </p>
                <a
                  href={`tel:${toTel(c.phone)}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-white/80 hover:text-s2-yellow"
                >
                  <Phone size={14} className="text-s2-yellow" /> {c.phone}
                </a>
              </div>
            ))}
          </div>

          {showCta && (
            <NavLink to="/projects" className="btn-outline mt-8 inline-flex">
              Explore Our Work <ArrowRight size={16} />
            </NavLink>
          )}
        </div>

        <div className="relative">
          <div className="relative w-full overflow-hidden bg-s2-panel">
            <img
              src="/about-s2.jpg"
              alt="S2 Signage wayfinding system design, signage concepts and pylon sign drawings"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute bottom-4 right-4 bg-s2-black/90 px-4 py-3 ring-1 ring-white/10">
            <p className="font-display text-3xl leading-none text-s2-yellow">50+</p>
            <p className="text-[10px] font-bold uppercase tracking-widest2 text-white/60">Projects Delivered</p>
          </div>
          <div className="absolute -bottom-5 left-4 bg-s2-yellow px-5 py-4 text-s2-black sm:-left-5">
            <p className="font-display text-4xl leading-none">6+</p>
            <p className="text-[10px] font-extrabold uppercase tracking-widest2">Years of Excellence</p>
          </div>
        </div>
      </div>
    </section>
  )
}
