import { useEffect, useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { fetchProjects } from '../lib/data'
import { CATEGORIES } from '../data/seed'
import type { Project } from '../types'
import ProjectCard from '../components/ProjectCard'
import ProjectModal from '../components/ProjectModal'
import UploadWidget from '../components/UploadWidget'

export default function Portfolio() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All')
  const [active, setActive] = useState<Project | null>(null)

  useEffect(() => {
    fetchProjects()
      .then(setProjects)
      .finally(() => setLoading(false))
  }, [])

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchesCategory = category === 'All' || p.category === category
      const q = search.trim().toLowerCase()
      const matchesSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
      return matchesCategory && matchesSearch
    })
  }, [projects, search, category])

  return (
    <div>
      <section className="border-b border-white/10">
        <div className="container-x py-16 text-center sm:py-20">
          <span className="eyebrow mx-auto mb-4 w-fit">Our Work</span>
          <h1 className="heading-xl">
            Project <span className="text-s2-yellow">Portfolio</span>
          </h1>

          <div className="mx-auto mt-8 max-w-xl">
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={18} />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search projects by name or category..."
                className="field-input pl-11 text-left"
                aria-label="Search projects"
              />
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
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

      <section className="border-b border-white/10 bg-s2-panel/40">
        <div className="container-x py-10">
          <UploadWidget />
        </div>
      </section>

      <section>
        <div className="container-x py-16 sm:py-20">
          <p className="mb-8 text-xs uppercase tracking-widest2 text-white/40">
            {loading ? 'Loading projects…' : `Showing ${filtered.length} of ${projects.length} projects`}
          </p>

          {!loading && filtered.length === 0 && (
            <div className="border border-white/10 py-20 text-center">
              <p className="text-sm text-white/50">No projects match your search. Try a different keyword or category.</p>
            </div>
          )}

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {filtered.map((p) => (
              <ProjectCard key={p.id} project={p} onPreview={setActive} />
            ))}
          </div>
        </div>
      </section>

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </div>
  )
}
