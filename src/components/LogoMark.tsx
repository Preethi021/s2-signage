interface Props {
  size?: number
}

/**
 * The compact brand mark used in the Navbar and Footer: a solid yellow
 * square with "S2" in bold black — matching the reference design video.
 * The full illustrated logo (public/logo.png) is brand artwork, not a
 * nav-sized icon, so it's used as the favicon / larger brand moments
 * instead of being squeezed into this small badge.
 */
export default function LogoMark({ size = 44 }: Props) {
  return (
    <span
      className="flex shrink-0 items-center justify-center bg-s2-yellow font-display text-s2-black"
      style={{ width: size, height: size, fontSize: size * 0.4 }}
      aria-hidden="true"
    >
      S2
    </span>
  )
}
