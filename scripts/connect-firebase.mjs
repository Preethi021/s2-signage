/**
 * npm run connect
 * Fetches this website's Firebase config from your Firebase account and writes
 * it into src/firebase-config.ts automatically. Creates the Web app if needed.
 * Requires one-time login:  npx firebase-tools login
 */
import { execSync } from 'node:child_process'
import { writeFileSync } from 'node:fs'

const PROJECT = 's2-signage'
const fb = (args) => {
  const out = execSync(`npx --yes firebase-tools ${args} --project ${PROJECT} --json`, {
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'inherit'],
  })
  const json = JSON.parse(out.slice(out.indexOf('{')))
  if (json.status !== 'success') throw new Error(json.error || out)
  return json.result
}

try {
  console.log(`\n▶ Looking for web apps in Firebase project "${PROJECT}"...`)
  let apps = fb('apps:list WEB')
  let app = Array.isArray(apps) && apps[0]
  if (!app) {
    console.log('▶ No web app yet — creating "S2 Website"...')
    app = fb('apps:create WEB "S2 Website"')
  }
  console.log(`▶ Using app ${app.displayName || ''} (${app.appId})`)

  const res = fb(`apps:sdkconfig WEB ${app.appId}`)
  let cfg = res.sdkConfig
  if (!cfg) {
    const text = res.fileContents || JSON.stringify(res)
    const get = (k) => (text.match(new RegExp(`"?${k}"?\\s*:\\s*"([^"]+)"`)) || [])[1] || ''
    cfg = Object.fromEntries(
      ['apiKey', 'authDomain', 'projectId', 'storageBucket', 'messagingSenderId', 'appId'].map((k) => [k, get(k)]),
    )
  }
  if (!cfg.apiKey || !cfg.appId) throw new Error('Could not read apiKey/appId from Firebase. Output: ' + JSON.stringify(res))

  const file = `/**
 * Firebase config for the S2 Signage website (filled in by "npm run connect").
 * These values are public by design — data is protected by firestore.rules.
 */
export const firebaseConfig = {
  apiKey: '${cfg.apiKey}',
  authDomain: '${cfg.authDomain || PROJECT + '.firebaseapp.com'}',
  projectId: '${cfg.projectId || PROJECT}',
  storageBucket: '${cfg.storageBucket || ''}',
  messagingSenderId: '${cfg.messagingSenderId || ''}',
  appId: '${cfg.appId}',
}
`
  writeFileSync(new URL('../src/firebase-config.ts', import.meta.url), file)
  console.log('\n✅ Connected! src/firebase-config.ts has been filled in.')
  console.log('   Refresh http://localhost:5173 — the yellow bar will be gone.\n')
} catch (err) {
  console.error('\n❌ Could not fetch the config automatically.')
  console.error('   If it says you are not logged in, run:  npx firebase-tools login   then run  npm run connect  again.')
  console.error('   Details:', err.message || err, '\n')
  process.exit(1)
}
