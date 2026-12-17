/**
 * ============================================================
 *  PASTE YOUR FIREBASE CONFIG HERE  (this is the only file to edit)
 * ============================================================
 *
 * Where to get it:
 *   Firebase Console → your project → ⚙️ Project settings → General
 *   → scroll to "Your apps" → select your Web app (</>) → "SDK setup and
 *   configuration" → choose "Config" → copy the values into the object below.
 *
 * These values are NOT secret — Firebase web config is designed to be public.
 * Your data is protected by firestore.rules and storage.rules instead.
 *
 * (Optional) values in a .env file (VITE_FIREBASE_...) override this file.
 */
export const firebaseConfig = {
  apiKey: 'AIzaSyA17NS236ZUswgLsxb6fhKLEzGPqUAuDkI', // ← paste from Project settings (starts with AIza...)
  authDomain: 's2-signage.firebaseapp.com',
  projectId: 's2-signage',
  storageBucket: 's2-signage.firebasestorage.app',
  messagingSenderId: '33379972462', // ← paste (a number)
  appId: '1:33379972462:web:13fbe4f442f73b3702fd7f', // ← paste (starts with 1:...)
}
