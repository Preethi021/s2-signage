/**
 * Turns raw Firebase error codes into plain-English messages that say exactly
 * which setup step is missing, so problems are easy to fix.
 */
export function friendlyFirebaseError(err: unknown): string {
  const code = (err as { code?: string })?.code ?? ''
  const msg = err instanceof Error ? err.message : String(err ?? '')

  if (msg.includes('not connected yet') || msg.includes('not set up')) return msg

  switch (code) {
    case 'auth/invalid-api-key':
    case 'auth/api-key-not-valid.-please-pass-a-valid-api-key.':
      return 'The apiKey in src/firebase-config.ts is wrong. Copy it again from Firebase Console → Project settings.'
    case 'auth/configuration-not-found':
    case 'auth/operation-not-allowed':
      return 'Email/Password sign-in is not enabled. Firebase Console → Authentication → Sign-in method → enable Email/Password.'
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
    case 'auth/invalid-email':
      return 'Email or password is incorrect — or this user has not been created yet. Firebase Console → Authentication → Users → Add user (use exactly the same email).'
    case 'auth/too-many-requests':
      return 'Too many attempts. Wait a few minutes and try again.'
    case 'auth/unauthorized-domain':
      return 'This website address is not authorised. Firebase Console → Authentication → Settings → Authorized domains → add this domain.'
    case 'auth/network-request-failed':
      return 'Network error — check your internet connection.'
    case 'permission-denied':
    case 'storage/unauthorized':
      return 'Permission denied by Firebase security rules. Publish firestore.rules and storage.rules (run "npm run deploy", or paste them into the Rules tab in the Console).'
    case 'not-found':
      return 'Firestore database has not been created. Firebase Console → Firestore Database → Create database.'
    case 'failed-precondition':
      return 'Firestore is not ready (database missing or index needed). Firebase Console → Firestore Database → Create database.'
    case 'unavailable':
      return 'Could not reach Firebase — check your internet connection, or that the Firestore database exists.'
    case 'storage/unknown':
    case 'storage/bucket-not-found':
    case 'storage/project-not-found':
      return 'Firebase Storage is not enabled. Firebase Console → Storage → Get started.'
    default:
      return msg || 'Something went wrong. Please try again.'
  }
}
