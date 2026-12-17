import { useEffect, useState } from 'react'
import { collection, getDocsFromServer, limit, query } from 'firebase/firestore'
import { CheckCircle2, Loader2, XCircle } from 'lucide-react'
import { db, firebaseProjectId, isFirebaseConfigured } from '../lib/firebase'
import { friendlyFirebaseError } from '../lib/firebaseErrors'

type Check = { label: string; ok: boolean | null; detail?: string }

/** Small checklist that shows whether this site is really talking to Firebase. */
export default function FirebaseStatus() {
  const [checks, setChecks] = useState<Check[]>([])

  useEffect(() => {
    const base: Check[] = [
      {
        label: 'Config pasted in src/firebase-config.ts',
        ok: isFirebaseConfigured,
        detail: isFirebaseConfigured ? `Project: ${firebaseProjectId}` : 'Paste the 6 values from Firebase Console → Project settings.',
      },
    ]
    if (!isFirebaseConfigured || !db) {
      setChecks(base)
      return
    }
    setChecks([...base, { label: 'Firestore database reachable', ok: null }])
    getDocsFromServer(query(collection(db, 'projects'), limit(1)))
      .then(() => setChecks([...base, { label: 'Firestore database reachable', ok: true }]))
      .catch((err) =>
        setChecks([...base, { label: 'Firestore database reachable', ok: false, detail: friendlyFirebaseError(err) }]),
      )
  }, [])

  return (
    <div className="mt-6 space-y-2 border-t border-white/10 pt-5">
      <p className="text-[10px] font-bold uppercase tracking-widest2 text-white/40">Firebase connection</p>
      {checks.map((c) => (
        <div key={c.label} className="flex items-start gap-2 text-xs">
          {c.ok === null ? (
            <Loader2 size={14} className="mt-0.5 shrink-0 animate-spin text-white/50" />
          ) : c.ok ? (
            <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-green-400" />
          ) : (
            <XCircle size={14} className="mt-0.5 shrink-0 text-red-400" />
          )}
          <div>
            <p className="text-white/80">{c.label}</p>
            {c.detail && <p className="text-white/40">{c.detail}</p>}
          </div>
        </div>
      ))}
    </div>
  )
}
