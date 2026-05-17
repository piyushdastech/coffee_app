export default function Story() {
  return (
    <section id="story" className="py-28 bg-cream-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section label */}
        <div className="ornament mb-16 max-w-xs">
          <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-espresso-400 whitespace-nowrap">
            Our Story
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Images grid */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              {/* Main large image */}
              <div className="col-span-2 img-zoom rounded-sm overflow-hidden aspect-[16/9]">
                <img
                  src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=900&q=80&auto=format&fit=crop"
                  alt="Barista at work behind the espresso bar"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Two smaller images */}
              <div className="img-zoom rounded-sm overflow-hidden aspect-square">
                <img
                  src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=500&q=80&auto=format&fit=crop"
                  alt="Coffee beans being poured"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="img-zoom rounded-sm overflow-hidden aspect-square">
                <img
                  src="https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=500&q=80&auto=format&fit=crop"
                  alt="Cozy café corner with warm light"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-6 -right-6 w-28 h-28 bg-espresso-600 flex flex-col items-center justify-center text-cream-50 rounded-full hidden lg:flex">
              <span className="font-display text-3xl font-semibold">8+</span>
              <span className="font-sans text-[9px] tracking-[0.15em] uppercase text-cream-300">
                Years Roasting
              </span>
            </div>
          </div>

          {/* Text content */}
          <div className="lg:pl-8">
            <h2 className="font-display text-5xl md:text-6xl text-espresso-600 leading-tight mb-8">
              Rooted in
              <br />
              <em>craft & curiosity.</em>
            </h2>

            <div className="space-y-5 font-body text-espresso-500 leading-loose text-[15px]">
              <p>
                Grounded began with a simple conviction: that coffee, grown
                thoughtfully and brewed with care, can be one of life's great
                pleasures. We opened our first café in Indiranagar, Bangalore,
                in 2016 — a small, honest space dedicated to flavour.
              </p>
              <p>
                Every lot we carry is direct-trade. We visit the farms, we know
                the families, and we pay prices that reflect the extraordinary
                labour that goes into producing exceptional coffee. Our roastery
                in Koramangala handles each harvest as its own creative project.
              </p>
              <p>
                We believe a great cup of coffee should slow you down, make you
                curious, and leave you wanting another.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap gap-10">
              {[
                ['12', 'Origins Sourced'],
                ['4', 'Cafés in India'],
                ['100%', 'Direct Trade'],
              ].map(([num, label]) => (
                <div key={label}>
                  <div className="font-display text-4xl text-espresso-500 font-semibold">
                    {num}
                  </div>
                  <div className="font-sans text-[10px] tracking-widest uppercase text-espresso-400 mt-1">
                    {label}
                  </div>
                </div>
              ))}
            </div>

            <a
              href="#roastery"
              className="inline-flex items-center gap-3 mt-10 font-sans text-xs tracking-widest uppercase text-espresso-600 border-b border-espresso-300 pb-0.5 hover:text-espresso-800 hover:border-espresso-500 transition-colors"
            >
              Visit the Roastery
              <span>→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
