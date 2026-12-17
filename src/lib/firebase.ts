import { initializeApp, type FirebaseApp } from 'firebase/app'
import { getAuth, type Auth } from 'firebase/auth'
import { getFirestore, type Firestore } from 'firebase/firestore'
import { getStorage, type FirebaseStorage } from 'firebase/storage'

import { firebaseConfig as fileConfig } from '../firebase-config'

// Values come from src/firebase-config.ts. Any VITE_FIREBASE_* variable set in
// a .env file overrides the matching value from that file.
const env = import.meta.env
const firebaseConfig = {
  apiKey: env.VITE_FIREBASE_API_KEY || fileConfig.apiKey,
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN || fileConfig.authDomain,
  projectId: env.VITE_FIREBASE_PROJECT_ID || fileConfig.projectId,
  storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET || fileConfig.storageBucket,
  messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID || fileConfig.messagingSenderId,
  appId: env.VITE_FIREBASE_APP_ID || fileConfig.appId,
}

export const firebaseProjectId = firebaseConfig.projectId

// Placeholder values that mean "not set up yet" - never treated as real config.
const PLACEHOLDER_VALUES = ['demo', 'demo-key', '', undefined, null, 'paste-here']

function looksReal(value: unknown): boolean {
  return typeof value === 'string' && !PLACEHOLDER_VALUES.includes(value) && value.length > 3
}

/**
 * True only when every required Firebase config value is present and doesn't
 * look like a leftover placeholder. Used across the app to decide whether to
 * attempt real Firebase calls or fall back to read-only sample content.
 */
export const isFirebaseConfigured =
  looksReal(firebaseConfig.apiKey) &&
  looksReal(firebaseConfig.authDomain) &&
  looksReal(firebaseConfig.projectId) &&
  looksReal(firebaseConfig.appId)

let app: FirebaseApp | null = null
let auth: Auth | null = null
let db: Firestore | null = null
let storage: FirebaseStorage | null = null

if (isFirebaseConfigured) {
  try {
    app = initializeApp(firebaseConfig)
    auth = getAuth(app)
    db = getFirestore(app)
    storage = getStorage(app)
  } catch (err) {
    // Config looked plausible but Firebase rejected it (e.g. wrong project,
    // deleted app, malformed key). Log it clearly and keep the site running
    // in read-only sample mode instead of crashing the whole page.
    console.error(
      '[S2 Signage] Firebase failed to initialize. The site will run with sample data only until this is fixed. Original error:',
      err,
    )
    app = null
    auth = null
    db = null
    storage = null
  }
} else {
  console.warn(
    '[S2 Signage] Firebase is not configured yet. ' +
      'The site is showing sample data only. Paste your Firebase config into src/firebase-config.ts.',
  )
}

export { auth, db, storage }
export default app
