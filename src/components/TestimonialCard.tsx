import { Star } from 'lucide-react'
import type { Testimonial } from '../types'

export default function TestimonialCard({ name, role, quote, rating }: Testimonial) {
  return (
    <div className="flex h-full flex-col border border-white/10 bg-s2-panel p-6">
      <div className="mb-4 flex gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={16}
            className={i < rating ? 'fill-s2-yellow text-s2-yellow' : 'text-white/20'}
          />
        ))}
      </div>
      <p className="flex-1 text-sm italic leading-relaxed text-white/70">&ldquo;{quote}&rdquo;</p>
      <div className="mt-5 border-t border-white/10 pt-4">
        <p className="text-sm font-bold uppercase tracking-wide">{name}</p>
        <p className="text-xs uppercase tracking-widest2 text-white/40">{role}</p>
      </div>
    </div>
  )
}
