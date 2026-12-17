import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { DEFAULT_SETTINGS, type SiteSettings } from '../data/site'
import { fetchSiteSettings } from '../lib/data'

interface Ctx {
  settings: SiteSettings
  /** Update what the site shows immediately (used after the admin saves). */
  setSettings: (s: SiteSettings) => void
}

const SiteSettingsContext = createContext<Ctx>({ settings: DEFAULT_SETTINGS, setSettings: () => {} })

export function SiteSettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SETTINGS)

  useEffect(() => {
    fetchSiteSettings().then(setSettings)
  }, [])

  return <SiteSettingsContext.Provider value={{ settings, setSettings }}>{children}</SiteSettingsContext.Provider>
}

export const useSiteSettings = () => useContext(SiteSettingsContext)
