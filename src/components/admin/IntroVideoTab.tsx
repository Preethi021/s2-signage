import { useEffect, useState, type FormEvent } from 'react'
import { CheckCircle2, Loader2, Upload } from 'lucide-react'
import { DEFAULT_INTRO_VIDEO, normaliseIntro, type IntroSettings } from '../../data/intro'
import { fetchIntroSettings, saveIntroSettings, uploadIntroVideo } from '../../lib/data'
import { friendlyFirebaseError } from '../../lib/firebaseErrors'

const MAX_BYTES = 25 * 1024 * 1024 // same limit as storage.rules

export default function IntroVideoTab({ setError }: { setError: (s: string) => void }) {
  const [form, setForm] = useState<IntroSettings | null>(null)
  const [progress, setProgress] = useState<number | null>(null)
  const [saving, setSaving] = useState(false)
  const [status, setStatus] = useState('')

  useEffect(() => {
    fetchIntroSettings().then((s) => {
      if (s) setForm(s)
      else setError('Could not load the intro video settings. Press Refresh to try again.')
    })
  }, [setError])

  if (!form) return <p className="text-sm text-white/50">Loading…</p>

  const update = (patch: Partial<IntroSettings>) => {
    setStatus('')
    setForm((f) => (f ? { ...f, ...patch } : f))
  }

  const upload = async (file: File) => {
    setError('')
    if (!['video/mp4', 'video/webm'].includes(file.type)) {
      setError('Please upload an MP4 (H.264) or WebM video. .mov files do not play in many browsers.')
      return
    }
    if (file.size >= MAX_BYTES) {
      setError('The video must be smaller than 25 MB.')
      return
    }
    setProgress(0)
    try {
      const url = await uploadIntroVideo(file, setProgress)
      update({ videoUrl: url })
      setStatus('Uploaded. Click Save to put it on the website.')
    } catch (ex) {
      setError(friendlyFirebaseError(ex))
    }
    setProgress(null)
  }

  const save = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    setStatus('')
    setSaving(true)
    try {
      await saveIntroSettings(normaliseIntro(form))
      setStatus('✓ Saved. Visitors will get this the next time they open the site.')
    } catch (ex) {
      setError(friendlyFirebaseError(ex))
    }
    setSaving(false)
  }

  return (
    <form onSubmit={save} className="max-w-2xl space-y-6">
      <label className="flex items-center gap-3 text-sm">
        <input
          type="checkbox"
          checked={form.enabled}
          onChange={(e) => update({ enabled: e.target.checked })}
          className="h-4 w-4 accent-[#F2B705]"
        />
        Play the intro video before the home page
      </label>

      <p className="text-xs text-white/40">
        The video plays when a visitor first opens the home page. It does not replay when they reload.
        To test it, open the website in a new private window.
      </p>

      <div>
        <label className="field-label">Video link (leave empty to use the built-in video)</label>
        <div className="flex gap-2">
          <input className="field-input" value={form.videoUrl} onChange={(e) => update({ videoUrl: e.target.value })} />
          <label className="btn-outline shrink-0 cursor-pointer px-4">
            {progress !== null ? `${progress}%` : <Upload size={16} />}
            <input
              type="file"
              accept="video/mp4,video/webm"
              className="hidden"
              disabled={progress !== null}
              onChange={(e) => {
                const file = e.target.files?.[0]
                if (file) upload(file)
                e.target.value = ''
              }}
            />
          </label>
        </div>
        <p className="mt-2 text-xs text-white/40">Uploading needs Firebase Storage to be enabled. MP4 (H.264), under 25 MB.</p>
      </div>

      <video src={form.videoUrl || DEFAULT_INTRO_VIDEO} controls preload="metadata" className="w-full border border-white/10 bg-black" />

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" className="btn-primary" disabled={saving || progress !== null}>
          {saving ? <Loader2 size={16} className="animate-spin" /> : <CheckCircle2 size={16} />} Save Intro Video
        </button>
        {status && <span className="text-sm text-green-400">{status}</span>}
      </div>
    </form>
  )
}
