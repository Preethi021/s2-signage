import { Mail, MapPin, Phone } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { toTel } from '../data/site'
import { useSiteSettings } from '../context/SiteSettingsContext'

export default function Footer() {
  const year = new Date().getFullYear()
  const { settings } = useSiteSettings()
  const { contacts, email, address } = settings

  return (
    <footer className="border-t border-white/10 bg-s2-panel">
      <div className="container-x grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center">
            <img src="/logo.png" alt="S2 Signage Design Consultancy" className="h-12 w-auto object-contain" />
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60">
            Innovative and professional signage solutions for commercial, residential and
            corporate projects across India — from wayfinding systems to full brand identity.
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-xs font-bold uppercase tracking-widest2 text-white/50">Navigate</h3>
          <ul className="space-y-2 text-sm text-white/70">
            <li><NavLink to="/about" className="hover:text-s2-yellow">About</NavLink></li>
            <li><NavLink to="/services" className="hover:text-s2-yellow">Services</NavLink></li>
            <li><NavLink to="/portfolio" className="hover:text-s2-yellow">Portfolio</NavLink></li>
            <li><NavLink to="/gallery" className="hover:text-s2-yellow">Gallery</NavLink></li>
            <li><NavLink to="/admin" className="hover:text-s2-yellow">Admin</NavLink></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-xs font-bold uppercase tracking-widest2 text-white/50">Contact</h3>
          <ul className="space-y-3 text-sm text-white/70">
            {contacts.map((c) => (
              <li key={c.name} className="flex items-start gap-2">
                <Phone size={16} className="mt-0.5 shrink-0 text-s2-yellow" />
                <a href={`tel:${toTel(c.phone)}`} className="hover:text-s2-yellow">
                  <span className="font-semibold text-white">{c.name}</span> · {c.phone}
                </a>
              </li>
            ))}
            <li className="flex items-center gap-2"><Mail size={16} className="text-s2-yellow" /> <a href={`mailto:${email}`} className="hover:text-s2-yellow">{email}</a></li>
            <li className="flex items-start gap-2"><MapPin size={16} className="mt-0.5 shrink-0 text-s2-yellow" /> {address}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-5">
        <div className="container-x flex flex-col items-center justify-between gap-2 text-xs text-white/40 sm:flex-row">
          <p>© {year} S2 Signage Design Consultancy. All rights reserved.</p>
          <p>Internal Signages · Terrace Signages · Wayfinding</p>
        </div>
      </div>
    </footer>
  )
}
