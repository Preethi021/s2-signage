import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  type User,
} from 'firebase/auth'
import { auth, isFirebaseConfigured } from '../lib/firebase'

interface AuthContextValue {
  user: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

const NOT_CONFIGURED_ERROR =
  'Firebase is not connected yet. Paste your Firebase config into src/firebase-config.ts (see README.md).'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!auth) {
      // Firebase isn't configured — there's no session to check, so stop
      // "loading" immediately instead of spinning forever.
      setLoading(false)
      return
    }
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u)
      setLoading(false)
    })
    return unsub
  }, [])

  async function login(email: string, password: string) {
    if (!auth) throw new Error(NOT_CONFIGURED_ERROR)
    await signInWithEmailAndPassword(auth, email, password)
  }

  async function logout() {
    if (!auth) return
    await signOut(auth)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {!isFirebaseConfigured && <FirebaseSetupBanner />}
      {children}
    </AuthContext.Provider>
  )
}

function FirebaseSetupBanner() {
  return (
    <div className="bg-yellow-500/15 px-4 py-2 text-center text-xs font-semibold text-yellow-300">
      Firebase is not connected yet — showing sample data only. Paste your Firebase config into{' '}
      <code className="rounded bg-black/30 px-1">src/firebase-config.ts</code> and save.
    </div>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
