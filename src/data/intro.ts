/**
 * Intro video shown before the home page. These are the DEFAULTS; the admin can
 * change them from Admin → Intro Video (stored in Firestore at settings/intro).
 */
export interface IntroSettings {
  enabled: boolean
  /** Empty = use the video bundled with the site (public/intro.mp4). */
  videoUrl: string
}

export const DEFAULT_INTRO_VIDEO = '/intro.mp4'

export const DEFAULT_INTRO: IntroSettings = {
  enabled: true,
  videoUrl: '',
}

/** Fills in anything missing or invalid with the default value. */
export function normaliseIntro(data: Partial<IntroSettings> | null | undefined): IntroSettings {
  return {
    enabled: typeof data?.enabled === 'boolean' ? data.enabled : DEFAULT_INTRO.enabled,
    videoUrl: typeof data?.videoUrl === 'string' ? data.videoUrl.trim() : DEFAULT_INTRO.videoUrl,
  }
}
