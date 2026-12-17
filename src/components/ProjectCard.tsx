import { Download } from 'lucide-react'
import type { Project } from '../types'
import BeforeAfterSlider from './BeforeAfterSlider'

interface Props {
  project: Project
  onPreview?: (project: Project) => void
}

export default function ProjectCard({ project, onPreview }: Props) {
  return (
    <article className="group flex flex-col border border-white/10 bg-s2-panel transition-colors hover:border-s2-yellow/50">
      <BeforeAfterSlider beforeImage={project.beforeImage} afterImage={project.afterImage} alt={project.title} />

      <div className="flex flex-1 flex-col gap-3 p-5">
        <span className="w-fit bg-white/5 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-s2-yellow">
          {project.category}
        </span>
        <h3 className="font-display text-xl uppercase tracking-wide">{project.title}</h3>
        <p className="text-sm leading-relaxed text-white/60">{project.description}</p>

        <div className="mt-auto flex items-center justify-between pt-3">
          <button
            type="button"
            onClick={() => onPreview?.(project)}
            className="text-xs font-bold uppercase tracking-widest2 text-white/70 hover:text-s2-yellow"
          >
            View Details →
          </button>

          {project.pdfUrl ? (
            <a
              href={project.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              download
              className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest2 text-s2-yellow hover:text-white"
            >
              <Download size={14} /> Download PDF
            </a>
          ) : (
            <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest2 text-white/25">
              <Download size={14} /> No PDF
            </span>
          )}
        </div>
      </div>
    </article>
  )
}
