import type { ClientLogo, Project, Testimonial } from '../types'

export const SEED_PROJECTS: Project[] = [
  {
    id: 'sumadhura-group',
    title: 'Sumadhura Gardens by the Brook',
    category: 'Wayfinding Systems',
    tags: ['Wayfinding', 'Internal Signages', 'Basement Signage'],
    featured: true,
    order: 1,
    sector: 'Residential',
    description: 'A premium residential development featuring 8 towers (Wings A–H), 908 homes, and 2 basement levels. S2 Signage Design Consultancy provided professional wayfinding and signage design solutions, including basement parking directions, floor-wise navigation, tower identification, and visitor guidance systems.',
    beforeImage: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1200&auto=format&fit=crop',
    afterImage: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1200&auto=format&fit=crop',
    thumbnail: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'anvita-ivana',
    title: 'Anvita Ivana, Kollur',
    category: 'Terrace Signages',
    tags: ['Wayfinding', 'Terrace Signages', 'Tower Identification'],
    featured: true,
    order: 2,
    sector: 'Residential',
    description: 'A premium residential development spread across 12.9 acres, featuring 6 towers and 1,700+ luxury apartments along with 70 Sky & Cloud Villas. S2 Signage Design Consultancy provided professional wayfinding and signage design solutions, including basement parking, floor directions, tower identification, terrace signage, and visitor guidance systems.',
    beforeImage: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1200&auto=format&fit=crop',
    afterImage: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=1200&auto=format&fit=crop',
    thumbnail: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'vasavi-atlantis',
    title: 'Vasavi Atlantis, Narsingi',
    category: 'Terrace Signages',
    tags: ['Terrace Signages', 'High-Rise'],
    featured: true,
    order: 3,
    sector: 'Residential',
    description: 'A landmark high-rise residential development featuring 8 towers with up to 45 floors. S2 Signage Design Consultancy provided professional terrace signage design, creating clear, premium, and visually consistent signage solutions for the project.',
    beforeImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200&auto=format&fit=crop',
    afterImage: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1200&auto=format&fit=crop',
    thumbnail: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800&auto=format&fit=crop',
  },
]

/**
 * Testimonials are only shown once real ones are added from the Admin dashboard
 * (Firestore "testimonials" collection) — no invented reviews on the live site.
 */
export const SEED_TESTIMONIALS: Testimonial[] = []

export const SEED_CLIENTS: ClientLogo[] = [
  { id: 'c1', name: 'Sumadhura Group' },
  { id: 'c2', name: 'Anvita Group' },
  { id: 'c3', name: 'Vasavi Group' },
]

export const CATEGORIES = [
  'All',
  'Internal Signages',
  'Terrace Signages',
  'Wayfinding Systems',
  'Logo Branding',
  'Corporate Branding',
] as const
