import { NavLink } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <p className="font-display text-6xl text-s2-yellow sm:text-8xl">404</p>
      <h1 className="heading-lg mt-4">Page Not Found</h1>
      <p className="mt-3 max-w-sm text-sm text-white/50">
        The page you&apos;re looking for doesn&apos;t exist or may have moved.
      </p>
      <NavLink to="/" className="btn-primary mt-8">Back to Home</NavLink>
    </div>
  )
}
