export type ProjectCategory =
  | 'Internal Signages'
  | 'Terrace Signages'
  | 'Wayfinding Systems'
  | 'Logo Branding'
  | 'Corporate Branding'

export interface Project {
  id: string
  title: string
  category: ProjectCategory
  tags: string[]
  sector: 'Residential' | 'Commercial'
  description: string
  beforeImage: string
  afterImage: string
  thumbnail: string
  pdfUrl?: string
  /** Client / developer logo shown on featured project cards. */
  logo?: string
  /** Show in the "Our Featured Projects" section on the home page. */
  featured?: boolean
  /** Lower numbers appear first. */
  order?: number
  createdAt?: number
}

export interface Testimonial {
  id: string
  name: string
  role: string
  quote: string
  rating: number
}

export interface ClientLogo {
  id: string
  name: string
}

export interface ContactMessage {
  name: string
  phone: string
  email: string
  message: string
  createdAt: number
  read?: boolean
}

export interface Submission {
  id: string
  fileName: string
  fileUrl: string
  fileType: 'pdf' | 'ppt'
  status: 'pending' | 'published' | 'rejected'
  projectName: string
  uploadedAt: number
}
