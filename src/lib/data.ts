import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore'
import { getDownloadURL, ref, uploadBytesResumable } from 'firebase/storage'
import { db, isFirebaseConfigured, storage } from './firebase'
import { SEED_CLIENTS, SEED_PROJECTS, SEED_TESTIMONIALS } from '../data/seed'
import { DEFAULT_SETTINGS, type SiteSettings } from '../data/site'
import { DEFAULT_INTRO, normaliseIntro, type IntroSettings } from '../data/intro'
import type { ClientLogo, ContactMessage, Project, Submission, Testimonial } from '../types'

/**
 * Every public read below tries Firestore first and falls back to the bundled
 * seed content if Firestore has no data yet (fresh project), isn't configured,
 * or the request fails. Admin writes go straight to Firestore/Storage, so
 * anything added in the Admin dashboard shows on the live site immediately.
 */

export const FIREBASE_NOT_CONFIGURED_MESSAGE =
  'Firebase is not connected yet. Paste your Firebase config into src/firebase-config.ts (see README.md).'

function requireDb() {
  if (!db) throw new Error(FIREBASE_NOT_CONFIGURED_MESSAGE)
  return db
}

export type MessageDoc = ContactMessage & { id: string }

function sortProjects(list: Project[]): Project[] {
  return list.map(withImageFallbacks).sort((a, b) => {
    const ao = a.order ?? 999
    const bo = b.order ?? 999
    if (ao !== bo) return ao - bo
    return (b.createdAt ?? 0) - (a.createdAt ?? 0)
  })
}

/* ---------------------------- Projects ---------------------------- */

/** Fills empty image fields from whichever image the project does have. */
function withImageFallbacks(p: Project): Project {
  const main = p.afterImage || p.thumbnail || p.beforeImage || p.logo || ''
  return {
    ...p,
    tags: p.tags ?? [],
    afterImage: p.afterImage || main,
    beforeImage: p.beforeImage || main,
    thumbnail: p.thumbnail || main,
  }
}

export async function fetchProjects(): Promise<Project[]> {
  if (!db) return SEED_PROJECTS
  try {
    const snap = await getDocs(collection(db, 'projects'))
    if (snap.empty) return SEED_PROJECTS
    return sortProjects(snap.docs.map((d) => ({ ...(d.data() as Omit<Project, 'id'>), id: d.id })))
  } catch (err) {
    console.error('[S2 Signage] Could not load projects from Firestore:', err)
    return SEED_PROJECTS
  }
}

/** Admin: returns only what's actually stored in Firestore (no seed fallback). */
export async function fetchStoredProjects(): Promise<Project[]> {
  const database = requireDb()
  const snap = await getDocs(collection(database, 'projects'))
  return sortProjects(snap.docs.map((d) => ({ ...(d.data() as Omit<Project, 'id'>), id: d.id })))
}

export async function saveProject(project: Project): Promise<Project> {
  const database = requireDb()
  const { id, ...data } = project
  const clean = Object.fromEntries(Object.entries(data).filter(([, v]) => v !== undefined))
  if (id) {
    await setDoc(doc(database, 'projects', id), { ...clean, updatedAt: Date.now() }, { merge: true })
    return project
  }
  const created = { ...clean, createdAt: Date.now() }
  const refDoc = await addDoc(collection(database, 'projects'), created)
  return { ...(created as Omit<Project, 'id'>), id: refDoc.id }
}

export async function deleteProject(id: string) {
  await deleteDoc(doc(requireDb(), 'projects', id))
}

/** Copies the built-in projects into Firestore so they can be edited from the dashboard. */
export async function importSeedProjects() {
  const database = requireDb()
  await Promise.all(
    SEED_PROJECTS.map((p) => {
      const { id, ...data } = p
      return setDoc(doc(database, 'projects', id), { ...data, createdAt: Date.now() }, { merge: true })
    }),
  )
}

/* -------------------------- Testimonials -------------------------- */

export async function fetchTestimonials(): Promise<Testimonial[]> {
  if (!db) return SEED_TESTIMONIALS
  try {
    const snap = await getDocs(collection(db, 'testimonials'))
    if (snap.empty) return SEED_TESTIMONIALS
    return snap.docs.map((d) => ({ ...(d.data() as Omit<Testimonial, 'id'>), id: d.id }))
  } catch {
    return SEED_TESTIMONIALS
  }
}

export async function addTestimonial(t: Omit<Testimonial, 'id'>) {
  const refDoc = await addDoc(collection(requireDb(), 'testimonials'), { ...t, createdAt: Date.now() })
  return { ...t, id: refDoc.id }
}

export async function deleteTestimonial(id: string) {
  await deleteDoc(doc(requireDb(), 'testimonials', id))
}

/* ----------------------------- Clients ---------------------------- */

export async function fetchClients(): Promise<ClientLogo[]> {
  if (!db) return SEED_CLIENTS
  try {
    const snap = await getDocs(collection(db, 'clients'))
    if (snap.empty) return SEED_CLIENTS
    return snap.docs.map((d) => ({ ...(d.data() as Omit<ClientLogo, 'id'>), id: d.id }))
  } catch {
    return SEED_CLIENTS
  }
}

export async function addClient(name: string) {
  const refDoc = await addDoc(collection(requireDb(), 'clients'), { name, createdAt: Date.now() })
  return { id: refDoc.id, name }
}

export async function deleteClient(id: string) {
  await deleteDoc(doc(requireDb(), 'clients', id))
}

/* ----------------------------- Messages --------------------------- */

export async function submitContactMessage(message: Omit<ContactMessage, 'createdAt'>) {
  await addDoc(collection(requireDb(), 'messages'), {
    ...message,
    read: false,
    createdAt: Date.now(),
    createdAtServer: serverTimestamp(),
  })
}

export async function fetchMessages(): Promise<MessageDoc[]> {
  const snap = await getDocs(query(collection(requireDb(), 'messages'), orderBy('createdAt', 'desc')))
  return snap.docs.map((d) => ({ ...(d.data() as ContactMessage), id: d.id }))
}

export async function setMessageRead(id: string, read: boolean) {
  await updateDoc(doc(requireDb(), 'messages', id), { read })
}

export async function deleteMessage(id: string) {
  await deleteDoc(doc(requireDb(), 'messages', id))
}

/* --------------------------- Submissions -------------------------- */

export async function fetchSubmissions(): Promise<Submission[]> {
  const snap = await getDocs(query(collection(requireDb(), 'submissions'), orderBy('uploadedAt', 'desc')))
  return snap.docs.map((d) => ({ ...(d.data() as Omit<Submission, 'id'>), id: d.id }))
}

export async function markSubmissionStatus(id: string, status: Submission['status']) {
  await updateDoc(doc(requireDb(), 'submissions', id), { status })
}

/* ----------------------------- Uploads ---------------------------- */

function uploadToStorage(
  file: File,
  path: string,
  onProgress?: (percent: number) => void,
): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!isFirebaseConfigured || !storage) {
      reject(new Error(FIREBASE_NOT_CONFIGURED_MESSAGE))
      return
    }
    const task = uploadBytesResumable(ref(storage, path), file, { contentType: file.type })
    task.on(
      'state_changed',
      (s) => onProgress?.(Math.round((s.bytesTransferred / s.totalBytes) * 100)),
      reject,
      async () => {
        try {
          resolve(await getDownloadURL(task.snapshot.ref))
        } catch (err) {
          reject(err)
        }
      },
    )
  })
}

const safeName = (name: string) => name.replace(/[^a-zA-Z0-9._-]/g, '_')

/**
 * Shrinks an image in the browser and returns it as a data URL, so images can
 * be stored directly in Firestore — this works on the free Spark plan, with
 * no Firebase Storage bucket required.
 */
function compressImage(file: File, maxSize = 1000): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    const url = URL.createObjectURL(file)
    img.onload = () => {
      URL.revokeObjectURL(url)
      const scale = Math.min(1, maxSize / Math.max(img.width, img.height))
      const canvas = document.createElement('canvas')
      canvas.width = Math.round(img.width * scale)
      canvas.height = Math.round(img.height * scale)
      canvas.getContext('2d')!.drawImage(img, 0, 0, canvas.width, canvas.height)
      // WebP keeps logo transparency and is small; step quality down if needed.
      let q = 0.82
      let out = canvas.toDataURL('image/webp', q)
      while (out.length > 250_000 && q > 0.4) {
        q -= 0.1
        out = canvas.toDataURL('image/webp', q)
      }
      resolve(out)
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('That file could not be read as an image.'))
    }
    img.src = url
  })
}

/**
 * Admin: turn an uploaded file into a URL the site can display.
 * Images → compressed and stored inside the project record (free plan OK).
 * PDFs   → uploaded to Firebase Storage (needs Storage enabled / Blaze plan).
 */
export async function uploadProjectAsset(file: File, onProgress?: (percent: number) => void) {
  if (file.type.startsWith('image/')) {
    onProgress?.(50)
    const dataUrl = await compressImage(file, file.size > 0 && /logo/i.test(file.name) ? 600 : 1000)
    onProgress?.(100)
    return dataUrl
  }
  return uploadToStorage(file, `projects/${Date.now()}-${safeName(file.name)}`, onProgress)
}

/**
 * Uploads a PDF/PPT project presentation to Firebase Storage and records
 * metadata in Firestore ("submissions" collection) so an admin can review
 * and publish it from the Admin dashboard.
 */
export async function uploadProjectFile(
  file: File,
  projectName: string,
  onProgress: (percent: number) => void,
): Promise<Submission> {
  const database = requireDb()
  const isPdf = file.type === 'application/pdf'
  const fileType: Submission['fileType'] = isPdf ? 'pdf' : 'ppt'
  const fileUrl = await uploadToStorage(file, `submissions/${Date.now()}-${safeName(file.name)}`, onProgress)
  const docData = {
    fileName: file.name,
    fileUrl,
    fileType,
    status: 'pending' as const,
    projectName: projectName || file.name,
    uploadedAt: Date.now(),
  }
  const docRef = await addDoc(collection(database, 'submissions'), docData)
  return { id: docRef.id, ...docData }
}

/* -------------------------- Site settings ------------------------- */

/** Contact details (phones, email, address, WhatsApp) — editable in Admin. */
export async function fetchSiteSettings(): Promise<SiteSettings> {
  if (!db) return DEFAULT_SETTINGS
  try {
    const snap = await getDoc(doc(db, 'settings', 'site'))
    if (!snap.exists()) return DEFAULT_SETTINGS
    const data = snap.data() as Partial<SiteSettings>
    return {
      contacts: Array.isArray(data.contacts) && data.contacts.length ? data.contacts : DEFAULT_SETTINGS.contacts,
      email: data.email || DEFAULT_SETTINGS.email,
      address: data.address || DEFAULT_SETTINGS.address,
      whatsapp: data.whatsapp || DEFAULT_SETTINGS.whatsapp,
    }
  } catch (err) {
    console.error('[S2 Signage] Could not load site settings:', err)
    return DEFAULT_SETTINGS
  }
}

export async function saveSiteSettings(settings: SiteSettings) {
  await setDoc(doc(requireDb(), 'settings', 'site'), { ...settings, updatedAt: Date.now() })
}

/* --------------------------- Intro video -------------------------- */

// Kept in its own document (settings/intro) so that saving Contact Info, which
// overwrites settings/site, can never wipe the intro settings.

/** Returns null if Firestore could not be reached. */
export async function fetchIntroSettings(): Promise<IntroSettings | null> {
  if (!db) return DEFAULT_INTRO
  try {
    const snap = await getDoc(doc(db, 'settings', 'intro'))
    return normaliseIntro(snap.exists() ? (snap.data() as Partial<IntroSettings>) : null)
  } catch (err) {
    console.error('[S2 Signage] Could not load intro video settings:', err)
    return null
  }
}

export async function saveIntroSettings(settings: IntroSettings) {
  await setDoc(doc(requireDb(), 'settings', 'intro'), { ...settings, updatedAt: Date.now() })
}

/**
 * Admin: uploads a replacement intro video to Firebase Storage. It goes in the
 * "projects" folder so the existing storage.rules already allow it.
 */
export async function uploadIntroVideo(file: File, onProgress?: (percent: number) => void) {
  return uploadToStorage(file, `projects/intro-${Date.now()}-${safeName(file.name)}`, onProgress)
}
