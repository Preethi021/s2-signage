import type { Project } from '../types'

/** Home-page featured project card: shows the client/developer logo instead of a photo. */
export default function FeaturedProjectCard({
  project,
  onPreview,
}: {
  project: Project
  onPreview: (p: Project) => void
}) {
  const brand = project.title.split(/[ ,]/)[0]
  return (
    <article className="group flex flex-col border border-white/10 bg-s2-panel transition-colors hover:border-s2-yellow/60">
      <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-white p-8">
        <span className="absolute left-3 top-3 z-10 bg-s2-black px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-s2-yellow">
          {project.sector}
        </span>
        {project.logo ? (
          <img
            src={project.logo}
            alt={`${brand} logo`}
            className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="text-center">
            <p className="font-display text-5xl uppercase tracking-wide text-s2-black">{brand}</p>
            <p className="mt-1 text-[10px] font-bold uppercase tracking-widest2 text-neutral-500">
              Logo coming soon
            </p>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="font-display text-2xl uppercase tracking-wide">{project.title}</h3>
        <p className="line-clamp-4 text-sm leading-relaxed text-white/60">{project.description}</p>
        <div className="flex flex-wrap gap-2 pt-1">
          {project.tags.map((t) => (
            <span key={t} className="border border-s2-yellow/30 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-s2-yellow/80">
              {t}
            </span>
          ))}
        </div>
        <button
          type="button"
          onClick={() => onPreview(project)}
          className="mt-auto w-fit pt-3 text-xs font-bold uppercase tracking-widest2 text-s2-yellow hover:text-white"
        >
          View Details →
        </button>
      </div>
    </article>
  )
}
