import { useRef, useState } from 'react'
import { CheckCircle2, FileText, Loader2, Upload } from 'lucide-react'
import { uploadProjectFile } from '../lib/data'

const ACCEPT_PDF = 'application/pdf'
const ACCEPT_PPT = '.ppt,.pptx,application/vnd.ms-powerpoint,application/vnd.openxmlformats-officedocument.presentationml.presentation'

export default function UploadWidget() {
  const pdfInputRef = useRef<HTMLInputElement>(null)
  const pptInputRef = useRef<HTMLInputElement>(null)
  const [progress, setProgress] = useState(0)
  const [status, setStatus] = useState<'idle' | 'uploading' | 'done' | 'error'>('idle')
  const [fileName, setFileName] = useState('')
  const [error, setError] = useState('')

  const handleFile = async (file: File | undefined) => {
    if (!file) return
    setError('')
    setFileName(file.name)
    setStatus('uploading')
    setProgress(0)
    try {
      await uploadProjectFile(file, file.name.replace(/\.[^.]+$/, ''), setProgress)
      setStatus('done')
    } catch (err) {
      console.error(err)
      setStatus('error')
      setError(
        err instanceof Error
          ? err.message
          : 'Upload failed. Check your Firebase Storage rules and connection, then try again.',
      )
    }
  }

  const reset = () => {
    setStatus('idle')
    setProgress(0)
    setFileName('')
    setError('')
    if (pdfInputRef.current) pdfInputRef.current.value = ''
    if (pptInputRef.current) pptInputRef.current.value = ''
  }

  return (
    <div className="border border-dashed border-white/20 p-8 text-center">
      {status === 'idle' && (
        <>
          <Upload className="mx-auto mb-3 text-white/40" size={28} />
          <p className="mb-5 text-sm text-white/60">Upload Your Project Presentation for Preview</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button type="button" className="btn-outline" onClick={() => pdfInputRef.current?.click()}>
              Upload PDF
            </button>
            <button type="button" className="btn-primary" onClick={() => pptInputRef.current?.click()}>
              Upload PPT
            </button>
          </div>
          <input
            ref={pdfInputRef}
            type="file"
            accept={ACCEPT_PDF}
            className="hidden"
            onChange={(e) => handleFile(e.target.files?.[0])}
          />
          <input
            ref={pptInputRef}
            type="file"
            accept={ACCEPT_PPT}
            className="hidden"
            onChange={(e) => handleFile(e.target.files?.[0])}
          />
          <p className="mt-4 text-[11px] uppercase tracking-widest2 text-white/30">
            Submitted files are reviewed by an admin before appearing in the public gallery.
          </p>
        </>
      )}

      {status === 'uploading' && (
        <div className="mx-auto max-w-sm">
          <Loader2 className="mx-auto mb-3 animate-spin text-s2-yellow" size={28} />
          <p className="mb-3 flex items-center justify-center gap-2 text-sm text-white/70">
            <FileText size={16} /> {fileName}
          </p>
          <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
            <div className="h-full bg-s2-yellow transition-all" style={{ width: `${progress}%` }} />
          </div>
          <p className="mt-2 text-xs text-white/40">{progress}%</p>
        </div>
      )}

      {status === 'done' && (
        <div className="mx-auto max-w-sm">
          <CheckCircle2 className="mx-auto mb-3 text-s2-yellow" size={28} />
          <p className="mb-4 text-sm text-white/70">
            <span className="font-semibold text-white">{fileName}</span> uploaded successfully and is pending
            admin review.
          </p>
          <button type="button" className="btn-outline" onClick={reset}>
            Upload another file
          </button>
        </div>
      )}

      {status === 'error' && (
        <div className="mx-auto max-w-sm">
          <p className="mb-4 text-sm text-red-400">{error}</p>
          <button type="button" className="btn-outline" onClick={reset}>
            Try again
          </button>
        </div>
      )}
    </div>
  )
}
