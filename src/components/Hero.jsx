export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-espresso-700"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1800&q=80&auto=format&fit=crop"
          alt="Coffee shop interior with warm lighting"
          className="w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-espresso-700/90 via-espresso-700/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso-700/60 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 md:py-48">
        <div className="max-w-2xl">
          {/* Eyebrow */}
          <p
            className="font-sans text-xs tracking-[0.35em] uppercase text-cream-300 mb-6 opacity-0 animate-fade-in-up"
            style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}
          >
            Est. 2016 · Bangalore
          </p>

          {/* Headline */}
          <h1
            className="font-display text-6xl md:text-8xl text-cream-50 leading-[1.0] mb-6 opacity-0 animate-fade-in-up"
            style={{ animationDelay: '0.4s', animationFillMode: 'forwards' }}
          >
            Where Every
            <br />
            <em className="text-cream-300">Cup Tells</em>
            <br />a Story.
          </h1>

          {/* Sub */}
          <p
            className="font-body text-cream-200 text-lg leading-relaxed mb-10 max-w-lg opacity-0 animate-fade-in-up"
            style={{ animationDelay: '0.6s', animationFillMode: 'forwards' }}
          >
            Single-origin beans, crafted with intention. We source from the
            world's finest farms and roast in small batches to honour every
            note.
          </p>

          {/* Buttons */}
          <div
            className="flex flex-wrap gap-4 opacity-0 animate-fade-in-up"
            style={{ animationDelay: '0.8s', animationFillMode: 'forwards' }}
          >
            <a
              href="#menu"
              className="font-sans text-xs tracking-widest uppercase bg-cream-300 text-espresso-700 px-8 py-4 hover:bg-cream-200 transition-colors"
            >
              Explore the Menu
            </a>
            <a
              href="#story"
              className="font-sans text-xs tracking-widest uppercase border border-cream-300/60 text-cream-200 px-8 py-4 hover:border-cream-200 hover:text-cream-50 transition-colors"
            >
              Our Story
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60">
        <span className="font-sans text-[10px] tracking-widest uppercase text-cream-300">
          Scroll
        </span>
        <div className="w-px h-12 bg-cream-300/50 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-cream-300 animate-[slideDown_2s_ease_infinite]" />
        </div>
      </div>

      <style>{`
        @keyframes slideDown {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(200%); }
        }
      `}</style>
    </section>
  )
}
