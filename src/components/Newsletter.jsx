import { useState } from 'react'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = () => {
    if (email.includes('@')) {
      setSubmitted(true)
    }
  }

  return (
    <section className="relative py-28 overflow-hidden bg-espresso-600">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=1600&q=80&auto=format&fit=crop"
          alt="Warm café atmosphere"
          className="w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-espresso-600/70" />
      </div>

      <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
        {/* Icon */}
        <div className="w-12 h-px bg-cream-400/50 mx-auto mb-8" />

        <h2 className="font-display text-4xl md:text-5xl text-cream-100 leading-tight mb-4">
          Good coffee,
          <br />
          <em className="text-cream-300">straight to you.</em>
        </h2>
        <p className="font-body text-cream-400 text-sm leading-relaxed mb-10 max-w-md mx-auto">
          Join 12,000+ coffee lovers. Get early access to new origins, seasonal
          menus, roastery tours, and brewing guides — no noise, just great
          coffee.
        </p>

        {submitted ? (
          <div className="font-display text-2xl text-cream-200 italic">
            Welcome to the community! ✦
          </div>
        ) : (
          <div className="flex flex-col sm:flex-row gap-0 max-w-sm mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="flex-1 bg-cream-50/10 border border-cream-400/30 text-cream-100 placeholder-cream-500 font-body text-sm px-5 py-4 outline-none focus:border-cream-300/60 transition-colors"
            />
            <button
              onClick={handleSubmit}
              className="font-sans text-[10px] tracking-widest uppercase bg-cream-300 text-espresso-700 px-6 py-4 hover:bg-cream-200 transition-colors whitespace-nowrap"
            >
              Subscribe
            </button>
          </div>
        )}

        <p className="font-sans text-[10px] tracking-wide text-cream-600 mt-5">
          No spam. Unsubscribe anytime.
        </p>
      </div>
    </section>
  )
}
