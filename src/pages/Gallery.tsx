import { useEffect, useState } from 'react'
import { X, ZoomIn } from 'lucide-react'
import { fetchProjects } from '../lib/data'
import { CATEGORIES } from '../data/seed'
import type { Project } from '../types'
import BeforeAfterSlider from '../components/BeforeAfterSlider'

export default function Gallery() {
  const [projects, setProjects] = useState<Project[]>([])
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All')
  const [zoomImage, setZoomImage] = useState<string | null>(null)

  useEffect(() => {
    fetchProjects().then(setProjects)
  }, [])

  const filtered = projects.filter((p) => category === 'All' || p.category === category)

  return (
    <div>
      <section className="border-b border-white/10">
        <div className="container-x py-16 text-center sm:py-20">
          <span className="eyebrow mx-auto mb-4 w-fit">Visual Showcase</span>
          <h1 className="heading-xl">
            Project <span className="text-s2-yellow">Gallery</span>
          </h1>
          <p className="mx-auto mt-4 max-w-md text-sm text-white/50">
            Drag the slider on each card to reveal Before &amp; After.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                className={`chip ${category === c ? 'chip-active' : ''}`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="container-x py-16 sm:py-20">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p) => (
              <div key={p.id} className="group relative border border-white/10 bg-s2-panel">
                <BeforeAfterSlider beforeImage={p.beforeImage} afterImage={p.afterImage} alt={p.title} />
                <button
                  type="button"
                  onClick={() => setZoomImage(p.afterImage)}
                  aria-label={`Zoom into ${p.title}`}
                  className="absolute bottom-3 right-3 z-30 flex h-9 w-9 items-center justify-center bg-black/60 text-white opacity-0 transition-opacity hover:bg-s2-yellow hover:text-s2-black group-hover:opacity-100"
                >
                  <ZoomIn size={16} />
                </button>
                <div className="p-4">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-s2-yellow">{p.category}</span>
                  <h3 className="mt-1 font-display text-lg uppercase tracking-wide">{p.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {zoomImage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setZoomImage(null)}
        >
          <button
            type="button"
            aria-label="Close zoom view"
            className="absolute right-5 top-5 text-white/70 hover:text-white"
            onClick={() => setZoomImage(null)}
          >
            <X size={28} />
          </button>
          <img src={zoomImage} alt="Zoomed project view" className="max-h-[85vh] max-w-[90vw] object-contain" />
        </div>
      )}
    </div>
  )
}
