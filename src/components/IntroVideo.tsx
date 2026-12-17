import { useCallback, useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { DEFAULT_INTRO, DEFAULT_INTRO_VIDEO, normaliseIntro, type IntroSettings } from '../data/intro'
import { fetchIntroSettings } from '../lib/data'

const CACHE_KEY = 's2-intro-settings'
const SEEN_KEY = 's2-intro-seen'
const SETTINGS_WAIT_MS = 1500 // longest we wait for Firebase before using the last known settings
const STALL_LIMIT_MS = 8000 // if the video makes no progress for this long, show the site
const MAX_INTRO_MS = 60000 // there is no skip button, so never hold anyone longer than this
const FADE_MS = 500

// Storage can be blocked (private mode etc.), so every access is guarded.
function readCache(): IntroSettings {
  try {
    const raw = localStorage.getItem(CACHE_KEY)
    return raw ? normaliseIntro(JSON.parse(raw)) : DEFAULT_INTRO
  } catch {
    return DEFAULT_INTRO
  }
}

function writeCache(s: IntroSettings) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(s))
  } catch {
    /* not essential */
  }
}

function hasSeen() {
  try {
    return sessionStorage.getItem(SEEN_KEY) === '1'
  } catch {
    return false
  }
}

function isReload() {
  const [entry] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[]
  return entry?.type === 'reload'
}

function markSeen() {
  try {
    sessionStorage.setItem(SEEN_KEY, '1')
  } catch {
    /* not essential */
  }
}

/**
 * Full-screen intro that plays when the site is first opened on "/". It does not
 * replay on reload or when moving between pages, and never appears on /admin or
 * other direct links. The site loads underneath it.
 */
export default function IntroVideo() {
  const { pathname } = useLocation()
  const [phase, setPhase] = useState<'loading' | 'playing' | 'leaving' | 'done'>(() =>
    pathname === '/' && !isReload() && !hasSeen() ? 'loading' : 'done',
  )
  const [src, setSrc] = useState('')
  const videoRef = useRef<HTMLVideoElement>(null)
  const lastProgress = useRef(Date.now())
  const visible = phase !== 'done'

  // Whichever page was opened first, this visit has started: no intro later on.
  useEffect(markSeen, [])

  const finish = useCallback(() => {
    videoRef.current?.pause()
    setPhase((p) => (p === 'done' ? p : 'leaving'))
  }, [])

  // 1. Decide whether to play, and which video.
  useEffect(() => {
    if (phase !== 'loading') return
    let settled = false
    const apply = (s: IntroSettings) => {
      if (settled) return
      settled = true
      window.clearTimeout(timer)
      if (!s.enabled) {
        setPhase('done')
        return
      }
      lastProgress.current = Date.now()
      setSrc(s.videoUrl || DEFAULT_INTRO_VIDEO)
      setPhase('playing')
    }
    const timer = window.setTimeout(() => apply(readCache()), SETTINGS_WAIT_MS)
    fetchIntroSettings().then((s) => {
      if (s) writeCache(s)
      apply(s ?? readCache())
    })
    return () => {
      settled = true
      window.clearTimeout(timer)
    }
  }, [phase])

  // 2. Start playback. Try with sound; browsers that forbid it get a muted start.
  useEffect(() => {
    const video = videoRef.current
    if (!src || !video) return
    let cancelled = false
    video.muted = false
    video.play().catch(() => {
      if (cancelled) return
      video.muted = true
      // If even muted playback is refused (e.g. battery saver), go to the site.
      video.play().catch(() => !cancelled && finish())
    })
    return () => {
      cancelled = true
    }
  }, [src, finish])

  // Safety net: a slow or broken video must never keep visitors off the site.
  useEffect(() => {
    if (phase !== 'playing') return
    const stall = window.setInterval(() => {
      if (document.hidden) lastProgress.current = Date.now()
      else if (Date.now() - lastProgress.current > STALL_LIMIT_MS) finish()
    }, 1000)
    const max = window.setTimeout(finish, MAX_INTRO_MS)
    return () => {
      window.clearInterval(stall)
      window.clearTimeout(max)
    }
  }, [phase, finish])

  useEffect(() => {
    if (phase !== 'leaving') return
    const id = window.setTimeout(() => setPhase('done'), FADE_MS)
    return () => window.clearTimeout(id)
  }, [phase])

  // Browser back/forward away from the home page closes the intro.
  useEffect(() => {
    if (pathname !== '/') setPhase('done')
  }, [pathname])

  // While the intro is up, the page behind can't be scrolled or tabbed into.
  useEffect(() => {
    if (!visible) return
    const shell = document.getElementById('app-shell')
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    shell?.setAttribute('inert', '')
    return () => {
      document.body.style.overflow = previous
      shell?.removeAttribute('inert')
    }
  }, [visible])

  if (!visible) return null

  const handleError = () => {
    // A custom video that fails falls back to the bundled one before giving up.
    if (src !== DEFAULT_INTRO_VIDEO) {
      lastProgress.current = Date.now()
      setSrc(DEFAULT_INTRO_VIDEO)
    } else finish()
  }

  return (
    <div
      role="dialog"
      aria-label="Intro video"
      className={`fixed inset-0 z-[200] bg-black transition-opacity duration-500 ${
        phase === 'leaving' ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      {src && (
        <video
          ref={videoRef}
          src={src}
          className="h-full w-full object-contain"
          playsInline
          preload="auto"
          onTimeUpdate={() => {
            lastProgress.current = Date.now()
          }}
          onEnded={finish}
          onError={handleError}
        />
      )}
    </div>
  )
}
