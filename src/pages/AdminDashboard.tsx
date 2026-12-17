import { useEffect, useState, type FormEvent } from 'react'
import {
  CheckCircle2,
  Download,
  ExternalLink,
  Loader2,
  LogOut,
  Mail,
  MailOpen,
  Pencil,
  Plus,
  RefreshCw,
  Star,
  Trash2,
  Upload,
  XCircle,
} from 'lucide-react'
import {
  addClient,
  addTestimonial,
  deleteClient,
  deleteMessage,
  deleteProject,
  deleteTestimonial,
  fetchClients,
  fetchMessages,
  fetchStoredProjects,
  fetchSubmissions,
  fetchTestimonials,
  importSeedProjects,
  saveSiteSettings,
  markSubmissionStatus,
  saveProject,
  setMessageRead,
  uploadProjectAsset,
  type MessageDoc,
} from '../lib/data'
import IntroVideoTab from '../components/admin/IntroVideoTab'
import { useAuth } from '../context/AuthContext'
import { friendlyFirebaseError } from '../lib/firebaseErrors'
import { useSiteSettings } from '../context/SiteSettingsContext'
import type { ContactPerson, SiteSettings } from '../data/site'
import { CATEGORIES } from '../data/seed'
import type { ClientLogo, Project, ProjectCategory, Submission, Testimonial } from '../types'

type Tab = 'contact' | 'projects' | 'messages' | 'submissions' | 'testimonials' | 'clients' | 'intro'

const EMPTY_PROJECT: Project = {
  id: '',
  title: '',
  category: 'Internal Signages',
  tags: [],
  sector: 'Residential',
  description: '',
  beforeImage: '',
  afterImage: '',
  thumbnail: '',
  logo: '',
  pdfUrl: '',
  featured: false,
  order: 10,
}

const errMsg = (e: unknown) => friendlyFirebaseError(e)

export default function AdminDashboard() {
  const { user, logout } = useAuth()
  const [tab, setTab] = useState<Tab>('contact')
  const [projects, setProjects] = useState<Project[]>([])
  const [messages, setMessages] = useState<MessageDoc[]>([])
  const [submissions, setSubmissions] = useState<Submission[]>([])
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])
  const [clients, setClients] = useState<ClientLogo[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [editing, setEditing] = useState<Project | null>(null)

  const loadData = async () => {
    setLoading(true)
    setError('')
    const results = await Promise.allSettled([
      fetchStoredProjects(),
      fetchMessages(),
      fetchSubmissions(),
      fetchTestimonials(),
      fetchClients(),
    ])
    if (results[0].status === 'fulfilled') setProjects(results[0].value)
    if (results[1].status === 'fulfilled') setMessages(results[1].value)
    if (results[2].status === 'fulfilled') setSubmissions(results[2].value)
    if (results[3].status === 'fulfilled') setTestimonials(results[3].value)
    if (results[4].status === 'fulfilled') setClients(results[4].value)
    const failed = results.find((r) => r.status === 'rejected') as PromiseRejectedResult | undefined
    if (failed) setError(`Some data could not be loaded: ${errMsg(failed.reason)}`)
    setLoading(false)
  }

  useEffect(() => {
    loadData()
  }, [])

  const unread = messages.filter((m) => !m.read).length

  const TABS: { id: Tab; label: string }[] = [
    { id: 'contact', label: 'Contact Info' },
    { id: 'projects', label: `Projects (${projects.length})` },
    { id: 'messages', label: `Messages (${messages.length}${unread ? ` · ${unread} new` : ''})` },
    { id: 'submissions', label: `Uploads (${submissions.length})` },
    { id: 'testimonials', label: `Testimonials (${testimonials.length})` },
    { id: 'clients', label: `Clients (${clients.length})` },
    { id: 'intro', label: 'Intro Video' },
  ]

  return (
    <div className="container-x py-10 sm:py-14">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <h1 className="font-display text-2xl uppercase tracking-wide">Admin Dashboard</h1>
          <p className="text-xs text-white/40">Signed in as {user?.email}</p>
        </div>
        <div className="flex gap-3">
          <button type="button" onClick={loadData} className="btn-outline">
            <RefreshCw size={16} /> Refresh
          </button>
          <button type="button" onClick={logout} className="btn-outline">
            <LogOut size={16} /> Sign Out
          </button>
        </div>
      </div>

      <div className="mb-8 flex flex-wrap gap-3">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`chip ${tab === t.id ? 'chip-active' : ''}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {error && <p className="mb-6 text-sm text-red-400">{error}</p>}
      {loading && <p className="text-sm text-white/50">Loading…</p>}

      {!loading && tab === 'contact' && <ContactInfoTab setError={setError} />}

      {!loading && tab === 'intro' && <IntroVideoTab setError={setError} />}

      {!loading && tab === 'projects' && (
        <ProjectsTab
          projects={projects}
          onEdit={setEditing}
          onChanged={loadData}
          setError={setError}
        />
      )}

      {!loading && tab === 'messages' && (
        <div className="space-y-4">
          {messages.length === 0 && <p className="text-sm text-white/40">No messages yet.</p>}
          {messages.map((m) => (
            <div
              key={m.id}
              className={`border p-5 ${m.read ? 'border-white/10 bg-s2-panel' : 'border-s2-yellow/50 bg-s2-yellow/5'}`}
            >
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <p className="font-bold">
                  {!m.read && <span className="mr-2 bg-s2-yellow px-1.5 py-0.5 text-[10px] font-extrabold text-s2-black">NEW</span>}
                  {m.name}
                </p>
                <div className="flex items-center gap-3">
                  <p className="text-xs text-white/40">{new Date(m.createdAt).toLocaleString()}</p>
                  <button
                    type="button"
                    title={m.read ? 'Mark as unread' : 'Mark as read'}
                    className="text-white/60 hover:text-s2-yellow"
                    onClick={async () => {
                      await setMessageRead(m.id, !m.read)
                      setMessages((prev) => prev.map((x) => (x.id === m.id ? { ...x, read: !m.read } : x)))
                    }}
                  >
                    {m.read ? <Mail size={16} /> : <MailOpen size={16} />}
                  </button>
                  <button
                    type="button"
                    title="Delete message"
                    className="text-red-400 hover:text-red-300"
                    onClick={async () => {
                      await deleteMessage(m.id)
                      setMessages((prev) => prev.filter((x) => x.id !== m.id))
                    }}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              <p className="mb-1 text-xs text-white/50">
                <a href={`mailto:${m.email}`} className="hover:text-s2-yellow">{m.email}</a>
                {m.phone && (
                  <>
                    {' · '}
                    <a href={`tel:${m.phone}`} className="hover:text-s2-yellow">{m.phone}</a>
                  </>
                )}
              </p>
              <p className="whitespace-pre-wrap text-sm text-white/70">{m.message}</p>
            </div>
          ))}
        </div>
      )}

      {!loading && tab === 'submissions' && (
        <div className="overflow-x-auto border border-white/10">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-white/5 text-xs uppercase tracking-widest2 text-white/40">
              <tr>
                <th className="p-4">File</th>
                <th className="p-4">Type</th>
                <th className="p-4">Status</th>
                <th className="p-4">Uploaded</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {submissions.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-6 text-center text-white/40">No uploads yet.</td>
                </tr>
              )}
              {submissions.map((s) => (
                <tr key={s.id} className="border-t border-white/10">
                  <td className="p-4">
                    <a href={s.fileUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-s2-yellow hover:underline">
                      {s.fileName} <ExternalLink size={12} />
                    </a>
                    <p className="text-xs text-white/40">{s.projectName}</p>
                  </td>
                  <td className="p-4 uppercase text-white/60">{s.fileType}</td>
                  <td className="p-4">
                    <span
                      className={`px-2 py-1 text-[10px] font-bold uppercase tracking-wider ${
                        s.status === 'published'
                          ? 'bg-green-500/15 text-green-400'
                          : s.status === 'rejected'
                          ? 'bg-red-500/15 text-red-400'
                          : 'bg-white/10 text-white/60'
                      }`}
                    >
                      {s.status}
                    </span>
                  </td>
                  <td className="p-4 text-white/50">{new Date(s.uploadedAt).toLocaleDateString()}</td>
                  <td className="p-4">
                    <div className="flex gap-2">
                      <button
                        type="button"
                        title="Publish"
                        onClick={async () => {
                          await markSubmissionStatus(s.id, 'published')
                          setSubmissions((prev) => prev.map((x) => (x.id === s.id ? { ...x, status: 'published' } : x)))
                        }}
                        className="text-green-400 hover:text-green-300"
                      >
                        <CheckCircle2 size={18} />
                      </button>
                      <button
                        type="button"
                        title="Reject"
                        onClick={async () => {
                          await markSubmissionStatus(s.id, 'rejected')
                          setSubmissions((prev) => prev.map((x) => (x.id === s.id ? { ...x, status: 'rejected' } : x)))
                        }}
                        className="text-red-400 hover:text-red-300"
                      >
                        <XCircle size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {!loading && tab === 'testimonials' && (
        <TestimonialsTab items={testimonials} setItems={setTestimonials} setError={setError} />
      )}

      {!loading && tab === 'clients' && <ClientsTab items={clients} setItems={setClients} setError={setError} />}

      {editing && (
        <ProjectEditor
          initial={editing}
          onClose={() => setEditing(null)}
          onSaved={() => {
            setEditing(null)
            loadData()
          }}
        />
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ */

function ProjectsTab({
  projects,
  onEdit,
  onChanged,
  setError,
}: {
  projects: Project[]
  onEdit: (p: Project) => void
  onChanged: () => void
  setError: (s: string) => void
}) {
  const [busy, setBusy] = useState(false)

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-3">
        <button type="button" className="btn-primary" onClick={() => onEdit({ ...EMPTY_PROJECT })}>
          <Plus size={16} /> Add Project
        </button>
        {projects.length === 0 && (
          <button
            type="button"
            className="btn-outline"
            disabled={busy}
            onClick={async () => {
              setBusy(true)
              try {
                await importSeedProjects()
                onChanged()
              } catch (e) {
                setError(errMsg(e))
              }
              setBusy(false)
            }}
          >
            {busy ? <Loader2 size={16} className="animate-spin" /> : <Download size={16} />} Import the 3 starter projects
          </button>
        )}
      </div>

      {projects.length === 0 && (
        <p className="mb-6 text-sm text-white/50">
          No projects stored yet — the site is showing the built-in Sumadhura, Anvita and Vasavi Atlantis
          projects. Click “Import the 3 starter projects” to copy them into the database so you can edit them
          and upload their logos.
        </p>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((p) => (
          <div key={p.id} className="flex gap-4 border border-white/10 bg-s2-panel p-4">
            <div className="flex h-20 w-24 shrink-0 items-center justify-center overflow-hidden bg-white">
              {p.logo || p.thumbnail ? (
                <img src={p.logo || p.thumbnail} alt="" className="max-h-full max-w-full object-contain" />
              ) : (
                <span className="text-[10px] text-neutral-500">No image</span>
              )}
            </div>
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-2 font-bold">
                {p.featured && <Star size={14} className="shrink-0 fill-s2-yellow text-s2-yellow" />}
                <span className="truncate">{p.title}</span>
              </p>
              <p className="text-xs text-white/50">
                {p.category} · {p.sector} · order {p.order ?? '—'}
              </p>
              <div className="mt-3 flex gap-4">
                <button type="button" onClick={() => onEdit(p)} className="flex items-center gap-1 text-xs font-bold uppercase text-s2-yellow hover:text-white">
                  <Pencil size={13} /> Edit
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    if (!window.confirm(`Delete “${p.title}”? This cannot be undone.`)) return
                    try {
                      await deleteProject(p.id)
                      onChanged()
                    } catch (e) {
                      setError(errMsg(e))
                    }
                  }}
                  className="flex items-center gap-1 text-xs font-bold uppercase text-red-400 hover:text-red-300"
                >
                  <Trash2 size={13} /> Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function FileField({
  label,
  value,
  accept,
  onChange,
}: {
  label: string
  value: string
  accept: string
  onChange: (url: string) => void
}) {
  const [progress, setProgress] = useState<number | null>(null)
  const [err, setErr] = useState('')
  return (
    <div>
      <label className="field-label">{label}</label>
      <div className="flex gap-2">
        <input
          className="field-input"
          placeholder="Paste a URL or upload"
          value={value.startsWith('data:') ? '✓ Uploaded image (saved in database)' : value}
          readOnly={value.startsWith('data:')}
          onChange={(e) => onChange(e.target.value)}
        />
        {value && (
          <button type="button" title="Remove" className="btn-outline shrink-0 px-3" onClick={() => onChange('')}>
            <XCircle size={16} />
          </button>
        )}
        <label className="btn-outline shrink-0 cursor-pointer px-4">
          {progress !== null ? `${progress}%` : <Upload size={16} />}
          <input
            type="file"
            accept={accept}
            className="hidden"
            onChange={async (e) => {
              const file = e.target.files?.[0]
              if (!file) return
              setErr('')
              setProgress(0)
              try {
                const url = await uploadProjectAsset(file, setProgress)
                onChange(url)
              } catch (ex) {
                setErr(errMsg(ex))
              }
              setProgress(null)
              e.target.value = ''
            }}
          />
        </label>
      </div>
      {value && accept.startsWith('image') && (
        <img src={value} alt="" className="mt-2 h-16 w-auto bg-white object-contain p-1" />
      )}
      {err && <p className="mt-1 text-xs text-red-400">{err}</p>}
    </div>
  )
}

function ProjectEditor({
  initial,
  onClose,
  onSaved,
}: {
  initial: Project
  onClose: () => void
  onSaved: () => void
}) {
  const [p, setP] = useState<Project>(initial)
  const [tags, setTags] = useState(initial.tags.join(', '))
  const [saving, setSaving] = useState(false)
  const [err, setErr] = useState('')
  const set = <K extends keyof Project>(k: K, v: Project[K]) => setP((prev) => ({ ...prev, [k]: v }))

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (!p.title.trim()) {
      setErr('Title is required.')
      return
    }
    setSaving(true)
    setErr('')
    try {
      // Empty image fields are filled automatically when the site reads the
      // project, so images aren't stored twice (keeps each record small).
      await saveProject({
        ...p,
        tags: tags.split(',').map((t) => t.trim()).filter(Boolean),
        thumbnail: p.thumbnail === p.afterImage ? '' : p.thumbnail,
        beforeImage: p.beforeImage === p.afterImage ? '' : p.beforeImage,
        order: Number(p.order) || 0,
      })
      onSaved()
    } catch (ex) {
      setErr(errMsg(ex))
      setSaving(false)
    }
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-black/85 p-4" onClick={onClose}>
      <form
        onSubmit={submit}
        onClick={(e) => e.stopPropagation()}
        className="my-8 w-full max-w-2xl space-y-4 border border-white/10 bg-s2-panel p-6"
      >
        <h2 className="font-display text-xl uppercase tracking-wide">{initial.id ? 'Edit Project' : 'Add Project'}</h2>

        <div>
          <label className="field-label">Title</label>
          <input className="field-input" value={p.title} onChange={(e) => set('title', e.target.value)} />
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="field-label">Category</label>
            <select className="field-input" value={p.category} onChange={(e) => set('category', e.target.value as ProjectCategory)}>
              {CATEGORIES.filter((c) => c !== 'All').map((c) => (
                <option key={c} value={c} className="bg-s2-black">{c}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="field-label">Sector</label>
            <select className="field-input" value={p.sector} onChange={(e) => set('sector', e.target.value as Project['sector'])}>
              <option value="Residential" className="bg-s2-black">Residential</option>
              <option value="Commercial" className="bg-s2-black">Commercial</option>
            </select>
          </div>
          <div>
            <label className="field-label">Display order</label>
            <input type="number" className="field-input" value={p.order ?? 0} onChange={(e) => set('order', Number(e.target.value))} />
          </div>
        </div>

        <div>
          <label className="field-label">Description</label>
          <textarea className="field-input min-h-[110px]" value={p.description} onChange={(e) => set('description', e.target.value)} />
        </div>

        <div>
          <label className="field-label">Tags (comma separated)</label>
          <input className="field-input" value={tags} onChange={(e) => setTags(e.target.value)} />
        </div>

        <label className="flex items-center gap-3 text-sm">
          <input type="checkbox" checked={!!p.featured} onChange={(e) => set('featured', e.target.checked)} className="h-4 w-4 accent-[#F2B705]" />
          Show in “Our Featured Projects” on the home page (first 3 by order)
        </label>

        <FileField label="Client / project logo (featured card)" accept="image/*" value={p.logo ?? ''} onChange={(v) => set('logo', v)} />
        <FileField label="Main photo (after)" accept="image/*" value={p.afterImage} onChange={(v) => set('afterImage', v)} />
        <FileField label="Before photo (for the before/after slider)" accept="image/*" value={p.beforeImage} onChange={(v) => set('beforeImage', v)} />
        <FileField label="Presentation PDF (optional — needs Firebase Storage)" accept="application/pdf" value={p.pdfUrl ?? ''} onChange={(v) => set('pdfUrl', v)} />

        {err && <p className="text-sm text-red-400">{err}</p>}

        <div className="flex justify-end gap-3 pt-2">
          <button type="button" className="btn-outline" onClick={onClose}>Cancel</button>
          <button type="submit" className="btn-primary" disabled={saving}>
            {saving ? <Loader2 size={16} className="animate-spin" /> : <CheckCircle2 size={16} />} Save
          </button>
        </div>
      </form>
    </div>
  )
}

function TestimonialsTab({
  items,
  setItems,
  setError,
}: {
  items: Testimonial[]
  setItems: (fn: (prev: Testimonial[]) => Testimonial[]) => void
  setError: (s: string) => void
}) {
  const [name, setName] = useState('')
  const [role, setRole] = useState('')
  const [quote, setQuote] = useState('')

  const add = async (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !quote.trim()) return
    try {
      const t = await addTestimonial({ name, role, quote, rating: 5 })
      setItems((prev) => [...prev, t])
      setName('')
      setRole('')
      setQuote('')
    } catch (ex) {
      setError(errMsg(ex))
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <form onSubmit={add} className="space-y-4 border border-white/10 bg-s2-panel p-5">
        <p className="text-sm text-white/60">Add a real client review. The “What Clients Say” section appears on the home page once at least one exists.</p>
        <input className="field-input" placeholder="Client name" value={name} onChange={(e) => setName(e.target.value)} />
        <input className="field-input" placeholder="Company / role" value={role} onChange={(e) => setRole(e.target.value)} />
        <textarea className="field-input min-h-[100px]" placeholder="What they said" value={quote} onChange={(e) => setQuote(e.target.value)} />
        <button type="submit" className="btn-primary"><Plus size={16} /> Add Testimonial</button>
      </form>
      <div className="space-y-3">
        {items.length === 0 && <p className="text-sm text-white/40">No testimonials yet.</p>}
        {items.map((t) => (
          <div key={t.id} className="flex items-start justify-between gap-4 border border-white/10 p-4">
            <div>
              <p className="font-bold">{t.name} <span className="text-xs font-normal text-white/50">· {t.role}</span></p>
              <p className="text-sm text-white/60">{t.quote}</p>
            </div>
            <button
              type="button"
              className="text-red-400 hover:text-red-300"
              onClick={async () => {
                try {
                  await deleteTestimonial(t.id)
                  setItems((prev) => prev.filter((x) => x.id !== t.id))
                } catch (ex) {
                  setError(errMsg(ex))
                }
              }}
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

function ClientsTab({
  items,
  setItems,
  setError,
}: {
  items: ClientLogo[]
  setItems: (fn: (prev: ClientLogo[]) => ClientLogo[]) => void
  setError: (s: string) => void
}) {
  const [name, setName] = useState('')
  return (
    <div className="max-w-xl space-y-4">
      <p className="text-sm text-white/60">
        Names shown in “Our Clients” on the home page. Until you add one here, the site shows Sumadhura, Anvita
        and Vasavi.
      </p>
      <form
        className="flex gap-3"
        onSubmit={async (e) => {
          e.preventDefault()
          if (!name.trim()) return
          try {
            const c = await addClient(name.trim())
            setItems((prev) => [...prev, c])
            setName('')
          } catch (ex) {
            setError(errMsg(ex))
          }
        }}
      >
        <input className="field-input" placeholder="Client name" value={name} onChange={(e) => setName(e.target.value)} />
        <button type="submit" className="btn-primary shrink-0"><Plus size={16} /> Add</button>
      </form>
      {items.map((c) => (
        <div key={c.id} className="flex items-center justify-between border border-white/10 p-3 text-sm">
          {c.name}
          <button
            type="button"
            className="text-red-400 hover:text-red-300"
            onClick={async () => {
              try {
                await deleteClient(c.id)
                setItems((prev) => prev.filter((x) => x.id !== c.id))
              } catch (ex) {
                setError(errMsg(ex))
              }
            }}
          >
            <Trash2 size={16} />
          </button>
        </div>
      ))}
    </div>
  )
}

/* ------------------------------------------------------------------ */

function ContactInfoTab({ setError }: { setError: (s: string) => void }) {
  const { settings, setSettings } = useSiteSettings()
  const [form, setForm] = useState<SiteSettings>(settings)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  useEffect(() => setForm(settings), [settings])

  const setContact = (i: number, patch: Partial<ContactPerson>) =>
    setForm((f) => ({ ...f, contacts: f.contacts.map((c, j) => (j === i ? { ...c, ...patch } : c)) }))

  const save = async (e: FormEvent) => {
    e.preventDefault()
    setSaved(false)
    setError('')
    const clean: SiteSettings = {
      ...form,
      email: form.email.trim(),
      address: form.address.trim(),
      whatsapp: form.whatsapp.trim(),
      contacts: form.contacts
        .map((c) => ({ name: c.name.trim(), role: c.role.trim(), phone: c.phone.trim() }))
        .filter((c) => c.name || c.phone),
    }
    if (!clean.contacts.length) {
      setError('Add at least one contact person with a phone number.')
      return
    }
    setSaving(true)
    try {
      await saveSiteSettings(clean)
      setSettings(clean)
      setSaved(true)
    } catch (ex) {
      setError(errMsg(ex))
    }
    setSaving(false)
  }

  return (
    <form onSubmit={save} className="max-w-3xl space-y-8">
      <p className="text-sm text-white/60">
        These details appear on the Contact page, the About section, the footer and the WhatsApp button.
        Changes go live on the website as soon as you click Save.
      </p>

      <div className="space-y-4">
        <h2 className="font-display text-lg uppercase tracking-wide">Contact People</h2>
        {form.contacts.map((c, i) => (
          <div key={i} className="grid gap-3 border border-white/10 bg-s2-panel p-4 sm:grid-cols-[1fr_1fr_1fr_auto] sm:items-end">
            <div>
              <label className="field-label">Name</label>
              <input className="field-input" value={c.name} onChange={(e) => setContact(i, { name: e.target.value })} />
            </div>
            <div>
              <label className="field-label">Role</label>
              <input className="field-input" value={c.role} onChange={(e) => setContact(i, { role: e.target.value })} />
            </div>
            <div>
              <label className="field-label">Phone</label>
              <input
                className="field-input"
                type="tel"
                placeholder="+91 98765 43210"
                value={c.phone}
                onChange={(e) => setContact(i, { phone: e.target.value })}
              />
            </div>
            <button
              type="button"
              title="Remove this person"
              className="btn-outline px-3 text-red-400"
              onClick={() => setForm((f) => ({ ...f, contacts: f.contacts.filter((_, j) => j !== i) }))}
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}
        <button
          type="button"
          className="btn-outline"
          onClick={() => setForm((f) => ({ ...f, contacts: [...f.contacts, { name: '', role: '', phone: '' }] }))}
        >
          <Plus size={16} /> Add Person
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="field-label">Email</label>
          <input className="field-input" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </div>
        <div>
          <label className="field-label">WhatsApp number (chat button)</label>
          <input className="field-input" type="tel" value={form.whatsapp} onChange={(e) => setForm({ ...form, whatsapp: e.target.value })} />
        </div>
        <div className="sm:col-span-2">
          <label className="field-label">Address</label>
          <input className="field-input" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button type="submit" className="btn-primary" disabled={saving}>
          {saving ? <Loader2 size={16} className="animate-spin" /> : <CheckCircle2 size={16} />} Save Contact Info
        </button>
        {saved && <span className="text-sm text-green-400">✓ Saved — the website now shows these details.</span>}
      </div>
    </form>
  )
}
