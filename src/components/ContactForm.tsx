import { useState, type FormEvent } from 'react'
import { CheckCircle2, Loader2, Send } from 'lucide-react'
import { submitContactMessage } from '../lib/data'
import { friendlyFirebaseError } from '../lib/firebaseErrors'
import { useSiteSettings } from '../context/SiteSettingsContext'

export default function ContactForm() {
  const { settings } = useSiteSettings()
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [error, setError] = useState('')

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please fill in your name, email and message.')
      return
    }
    setError('')
    setStatus('sending')
    try {
      await submitContactMessage({ name, phone, email, message })
      setStatus('sent')
      setName('')
      setPhone('')
      setEmail('')
      setMessage('')
    } catch (err) {
      console.error(err)
      setStatus('error')
      setError(
        `${friendlyFirebaseError(err)} You can also call us on ${settings.contacts.map((c) => c.phone).join(' or ')}.`,
      )
    }
  }

  if (status === 'sent') {
    return (
      <div className="flex flex-col items-center gap-3 border border-s2-yellow/30 bg-s2-yellow/5 p-10 text-center">
        <CheckCircle2 className="text-s2-yellow" size={40} />
        <h3 className="font-display text-xl uppercase tracking-wide">Message Sent</h3>
        <p className="max-w-sm text-sm text-white/60">
          Thanks for reaching out — our team will get back to you within 1–2 business days.
        </p>
        <button type="button" className="btn-outline mt-2" onClick={() => setStatus('idle')}>
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div>
        <label htmlFor="name" className="field-label">Your Name</label>
        <input
          id="name"
          className="field-input"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>

      <div>
        <label htmlFor="phone" className="field-label">Phone Number</label>
        <input
          id="phone"
          className="field-input"
          placeholder="+91 XXXXX XXXXX"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
      </div>

      <div>
        <label htmlFor="email" className="field-label">Email Address</label>
        <input
          id="email"
          type="email"
          className="field-input"
          placeholder="your@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>

      <div>
        <label htmlFor="message" className="field-label">Message</label>
        <textarea
          id="message"
          className="field-input min-h-[120px] resize-y"
          placeholder="Tell us about your signage project..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        />
      </div>

      {error && <p className="text-sm text-red-400">{error}</p>}

      <button type="submit" disabled={status === 'sending'} className="btn-primary w-full sm:w-auto">
        {status === 'sending' ? (
          <>
            <Loader2 size={16} className="animate-spin" /> Sending...
          </>
        ) : (
          <>
            <Send size={16} /> Send Message
          </>
        )}
      </button>
    </form>
  )
}
