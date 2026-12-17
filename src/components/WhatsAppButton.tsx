import { MessageCircle } from 'lucide-react'
import { toWhatsApp } from '../data/site'
import { useSiteSettings } from '../context/SiteSettingsContext'

export default function WhatsAppButton() {
  const { settings } = useSiteSettings()
  const text = encodeURIComponent('Hi S2 Signage, I would like to discuss a signage project.')
  return (
    <a
      href={`https://wa.me/${toWhatsApp(settings.whatsapp)}?text=${text}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/50 transition-transform hover:scale-110"
    >
      <MessageCircle size={28} />
    </a>
  )
}
