import { useEffect, useState } from 'react'
import { fetchProjects } from '../lib/data'
import type { Project } from '../types'
import ProjectCard from '../components/ProjectCard'
import ProjectModal from '../components/ProjectModal'

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([])
  const [active, setActive] = useState<Project | null>(null)

  useEffect(() => {
    fetchProjects().then(setProjects)
  }, [])

  return (
    <div>
      <section className="border-b border-white/10">
        <div className="container-x py-16 sm:py-20">
          <span className="eyebrow mb-4">Our Work</span>
          <h1 className="heading-xl">
            All <span className="text-s2-yellow">Projects</span>
          </h1>
        </div>
      </section>

      <section>
        <div className="container-x py-16 sm:py-20">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => (
              <ProjectCard key={p.id} project={p} onPreview={setActive} />
            ))}
          </div>
        </div>
      </section>

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </div>
  )
}
