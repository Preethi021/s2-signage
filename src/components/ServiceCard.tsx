import type { Service } from '../data/site'

/**
 * Service tile. On hover (desktop) or tap/focus (mobile) a panel pops up over
 * the card showing the full description and what's included.
 */
export default function ServiceCard({ service, large = false }: { service: Service; large?: boolean }) {
  const Icon = service.icon
  return (
    <div
      tabIndex={0}
      className={`group relative h-full outline-none ${large ? 'min-h-[260px]' : 'min-h-[200px]'}`}
    >
      {/* Resting state */}
      <div
        className={`flex h-full flex-col border bg-s2-panel transition-colors ${
          large ? 'border-s2-yellow/40 p-8' : 'border-white/10 p-6'
        }`}
      >
        {large && (
          <span className="mb-4 w-fit bg-s2-yellow px-2 py-1 text-[10px] font-extrabold uppercase tracking-widest2 text-s2-black">
            Core Service
          </span>
        )}
        <span
          className={`mb-5 flex items-center justify-center bg-s2-yellow/10 text-s2-yellow ${
            large ? 'h-14 w-14' : 'h-11 w-11'
          }`}
        >
          <Icon size={large ? 28 : 22} />
        </span>
        <h3
          className={`mb-3 font-display uppercase tracking-wide ${
            large ? 'text-2xl text-s2-yellow sm:text-3xl' : 'text-xl'
          }`}
        >
          {service.title}
        </h3>
        <p className="text-sm leading-relaxed text-white/60">{service.short}</p>
        <span className="mt-auto pt-5 text-[10px] font-bold uppercase tracking-widest2 text-white/30">
          Hover for details
        </span>
      </div>

      {/* Pop-up with full content */}
      <div
        className="pointer-events-none absolute -inset-2 z-20 flex origin-center scale-95 flex-col border border-s2-yellow bg-s2-black p-7 opacity-0 shadow-2xl shadow-black/80 transition-all duration-200 group-hover:pointer-events-auto group-hover:scale-100 group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:scale-100 group-focus-within:opacity-100"
      >
        <div className="mb-3 flex items-center gap-3">
          <Icon size={22} className="shrink-0 text-s2-yellow" />
          <h3 className="font-display text-xl uppercase tracking-wide text-s2-yellow">{service.title}</h3>
        </div>
        <p className="mb-4 text-sm leading-relaxed text-white/80">{service.full}</p>
        <ul className="space-y-1.5">
          {service.points.map((pt) => (
            <li key={pt} className="flex items-start gap-2 text-sm text-white/70">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-s2-yellow" />
              {pt}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
