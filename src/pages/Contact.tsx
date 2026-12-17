import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { toTel, toWhatsApp } from '../data/site'
import { useSiteSettings } from '../context/SiteSettingsContext'
import ContactForm from '../components/ContactForm'

export default function Contact() {
  const { settings } = useSiteSettings()
  const { contacts, email, address } = settings
  return (
    <div>
      <section className="border-b border-white/10">
        <div className="container-x py-16 sm:py-20">
          <span className="eyebrow mb-4">Get In Touch</span>
          <h1 className="heading-xl">
            Contact <span className="text-s2-yellow">Us</span>
          </h1>
          <p className="mt-6 max-w-xl text-sm leading-relaxed text-white/60">
            Have a project in mind? Tell us a bit about it and our team will follow up with next
            steps and a rough scope.
          </p>
        </div>
      </section>

      <section>
        <div className="container-x grid gap-12 py-16 sm:py-20 lg:grid-cols-2">
          <div className="space-y-6">
            {contacts.map((c) => (
              <div key={c.name} className="flex items-start gap-4 border border-s2-yellow/40 bg-s2-panel p-5">
                <Phone className="mt-1 shrink-0 text-s2-yellow" size={22} />
                <div className="flex-1">
                  <p className="font-display text-xl uppercase tracking-wide text-white">{c.name}</p>
                  <p className="mb-2 text-[10px] font-extrabold uppercase tracking-widest2 text-s2-yellow">{c.role}</p>
                  <a href={`tel:${toTel(c.phone)}`} className="text-base font-semibold text-white/90 hover:text-s2-yellow">
                    {c.phone}
                  </a>
                </div>
                <a
                  href={`https://wa.me/${toWhatsApp(c.phone)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`WhatsApp ${c.name}`}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white hover:scale-110"
                >
                  <MessageCircle size={20} />
                </a>
              </div>
            ))}
            <div className="flex items-start gap-4 border border-white/10 bg-s2-panel p-5">
              <Mail className="mt-0.5 shrink-0 text-s2-yellow" size={20} />
              <div>
                <p className="text-xs font-bold uppercase tracking-widest2 text-white/40">Email</p>
                <a href={`mailto:${email}`} className="text-sm text-white/80 hover:text-s2-yellow">{email}</a>
              </div>
            </div>
            <div className="flex items-start gap-4 border border-white/10 bg-s2-panel p-5">
              <MapPin className="mt-0.5 shrink-0 text-s2-yellow" size={20} />
              <div>
                <p className="text-xs font-bold uppercase tracking-widest2 text-white/40">Address</p>
                <p className="text-sm text-white/80">{address}</p>
              </div>
            </div>
          </div>

          <div className="border border-white/10 bg-s2-panel p-6 sm:p-8">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  )
}
