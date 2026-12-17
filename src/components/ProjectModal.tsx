import { useEffect } from 'react'
import { Download, Maximize2, X } from 'lucide-react'
import type { Project } from '../types'

interface Props {
  project: Project | null
  onClose: () => void
}

export default function ProjectModal({ project, onClose }: Props) {
  useEffect(() => {
    if (!project) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [project, onClose])

  if (!project) return null

  const openFullscreen = () => {
    if (project.pdfUrl) window.open(project.pdfUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} details`}
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-white/10 bg-s2-panel"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/10 p-4">
          <h3 className="font-display text-lg uppercase tracking-wide">{project.title}</h3>
          <button type="button" onClick={onClose} aria-label="Close" className="text-white/60 hover:text-white">
            <X size={22} />
          </button>
        </div>

        <img src={project.afterImage} alt={project.title} className="max-h-[45vh] w-full object-cover" />

        <div className="space-y-4 p-6">
          <span className="w-fit bg-white/5 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-s2-yellow">
            {project.category}
          </span>
          <p className="text-sm leading-relaxed text-white/70">{project.description}</p>

          <div className="flex flex-wrap gap-2 pt-1">
            {project.tags.map((tag) => (
              <span key={tag} className="chip">{tag}</span>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 pt-4">
            {project.pdfUrl ? (
              <>
                <button type="button" onClick={openFullscreen} className="btn-primary">
                  <Maximize2 size={16} /> Full Screen Presentation
                </button>
                <a href={project.pdfUrl} download target="_blank" rel="noopener noreferrer" className="btn-outline">
                  <Download size={16} /> Download PDF
                </a>
              </>
            ) : (
              <p className="text-xs uppercase tracking-widest2 text-white/40">
                No presentation file uploaded for this project yet.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
