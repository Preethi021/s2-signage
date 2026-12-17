import { Building2, Compass, Landmark, Palette, Signpost, type LucideIcon } from 'lucide-react'

export interface ContactPerson {
  name: string
  role: string
  phone: string
}

/**
 * Contact details shown across the site. These are only the DEFAULTS — the
 * admin can change them any time from Admin → Contact Info (stored in
 * Firestore at settings/site), and the site uses those saved values.
 */
export interface SiteSettings {
  contacts: ContactPerson[]
  email: string
  address: string
  /** WhatsApp number for the floating chat button (digits, with country code). */
  whatsapp: string
}

export const DEFAULT_SETTINGS: SiteSettings = {
  contacts: [
    { name: 'M. Sidhu', role: 'Creative Designer', phone: '+91 95505 55528' },
    { name: 'K. Sidhu', role: 'Way Finding Designer', phone: '+91 97054 28632' },
  ],
  email: 's2sigangedesignconsultancy@gmail.com',
  address: 'Hyderabad, Telangana, India',
  whatsapp: '+91 95505 55528',
}

/** "+91 95505 55528" -> "+919550555528" (for tel: links). */
export const toTel = (phone: string) => {
  const digits = phone.replace(/[^\d+]/g, '')
  if (digits.startsWith('+')) return digits
  return digits.length === 10 ? `+91${digits}` : `+${digits}`
}

/** "+91 95505 55528" -> "919550555528" (for wa.me links). */
export const toWhatsApp = (phone: string) => toTel(phone).replace('+', '')

export const STATS = [
  { label: 'Projects', value: '50+' },
  { label: 'Years', value: '6+' },
  { label: 'Quality', value: '100%' },
]

export interface Service {
  icon: LucideIcon
  title: string
  short: string
  full: string
  points: string[]
  highlight: boolean
}

/**
 * Core services (highlight: true) are shown large and first.
 * "Signage Branding" has been removed as requested.
 */
export const SERVICES: Service[] = [
  {
    icon: Signpost,
    title: 'Internal Signages',
    short: 'Comprehensive interior signage systems for offices, residences and commercial buildings.',
    full: 'Directional, door, floor and safety signage designed for clarity inside offices, hospitals, campuses, clubhouses and residential lobbies — planned, detailed and documented so fabricators can build with confidence.',
    points: ['Directional & directory signs', 'Door & room ID plates', 'Lift lobby & floor identification', 'Safety & compliance signage'],
    highlight: true,
  },
  {
    icon: Building2,
    title: 'Terrace Signages',
    short: 'High-impact rooftop signage that commands skyline attention.',
    full: 'Illuminated rooftop lettering and structures engineered for visibility, weather resistance and skyline impact — from concept and scale studies to lighting and structural mounting details for high-rise towers.',
    points: ['Rooftop letter design & scale studies', 'LED illumination concepts', 'Structural mounting & wind-load coordination', 'Day & night visibility studies'],
    highlight: true,
  },
  {
    icon: Compass,
    title: 'Wayfinding Systems',
    short: 'Intuitive navigation systems for complex multi-tower and multi-zone environments.',
    full: 'End-to-end wayfinding design for large gated communities and campuses — basement parking directions, tower identification, floor-wise navigation and visitor guidance, from master planning to on-site sign placement.',
    points: ['Wayfinding master planning', 'Basement & parking navigation', 'Tower & floor identification', 'Pictogram & sign families'],
    highlight: true,
  },
  {
    icon: Palette,
    title: 'Logo Branding',
    short: 'Strategic logo design and brand identity for businesses of every size.',
    full: 'Complete logo design and brand identity systems that translate cleanly across every physical touchpoint — signage, stationery and site branding.',
    points: ['Logo & mark design', 'Brand guideline documents', 'Colour & typography systems', 'Signage-ready brand kits'],
    highlight: false,
  },
  {
    icon: Landmark,
    title: 'Corporate Branding Solutions',
    short: 'Holistic branding packages covering every visual touchpoint of your business.',
    full: 'Corporate identity programmes that bring your brand into the built environment — reception walls, facade identity, environmental graphics and campus branding.',
    points: ['Reception & feature walls', 'Facade identity', 'Environmental graphics', 'Campus brand rollouts'],
    highlight: false,
  },
]
