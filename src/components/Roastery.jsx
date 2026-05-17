export default function Roastery() {
  const steps = [
    {
      num: '01',
      title: 'Origin & Sourcing',
      desc: 'We travel to farms in Ethiopia, Colombia, Guatemala, and India to hand-select each harvest. Relationships first — always.',
    },
    {
      num: '02',
      title: 'Small-Batch Roasting',
      desc: 'Our Probat roasters work in micro-batches. Every profile is dialled in by hand to coax the best from each origin.',
    },
    {
      num: '03',
      title: 'Quality Control',
      desc: 'Every roast is cupped and scored before leaving the roastery. If it doesn't pass our palate, it doesn't reach yours.',
    },
    {
      num: '04',
      title: 'Fresh to Cup',
      desc: 'Beans ship to our cafés within 48 hours of roasting. Freshness isn't a marketing claim — it's a commitment.',
    },
  ]

  return (
    <section id="roastery" className="bg-espresso-700 py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-end mb-20">
          <div>
            <div className="ornament mb-6 max-w-xs">
              <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-cream-400 whitespace-nowrap">
                The Roastery
              </span>
            </div>
            <h2 className="font-display text-5xl md:text-6xl text-cream-100 leading-tight">
              From seed
              <br />
              <em className="text-cream-300">to your cup.</em>
            </h2>
          </div>
          <div>
            <p className="font-body text-cream-400 leading-loose text-[15px]">
              Our Koramangala roastery is the engine of everything. Open to
              visitors every Saturday morning, it's a working space: a little
              loud, occasionally smoky, and completely honest about what it
              takes to bring exceptional coffee to your table.
            </p>
            <a
              href="#locations"
              className="inline-flex items-center gap-3 mt-6 font-sans text-xs tracking-widest uppercase text-cream-300 border-b border-cream-600 pb-0.5 hover:text-cream-100 hover:border-cream-400 transition-colors"
            >
              Book a Roastery Tour →
            </a>
          </div>
        </div>

        {/* Full-width image */}
        <div className="img-zoom rounded-sm overflow-hidden mb-20 aspect-[21/8]">
          <img
            src="https://images.unsplash.com/photo-1606791405792-1004f1718d0c?w=1800&q=80&auto=format&fit=crop"
            alt="Coffee roasting facility with industrial roasting machines"
            className="w-full h-full object-cover opacity-80"
          />
        </div>

        {/* Process steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step) => (
            <div key={step.num} className="border-t border-cream-600/40 pt-6">
              <div className="font-display text-4xl text-cream-600/40 mb-3">
                {step.num}
              </div>
              <h3 className="font-display text-xl text-cream-200 mb-3">
                {step.title}
              </h3>
              <p className="font-body text-cream-500 text-sm leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Origins banner */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-px bg-cream-600/20 border border-cream-600/20">
          {[
            { country: 'Ethiopia', region: 'Yirgacheffe', note: 'Floral · Bright · Citrus' },
            { country: 'Colombia', region: 'Huila', note: 'Stone Fruit · Caramel · Clean' },
            { country: 'Guatemala', region: 'Antigua', note: 'Chocolate · Nutty · Balanced' },
            { country: 'India', region: 'Coorg', note: 'Earthy · Spiced · Full-Body' },
          ].map((origin) => (
            <div
              key={origin.country}
              className="bg-espresso-700 p-6 hover:bg-espresso-600 transition-colors group"
            >
              <div className="font-sans text-[9px] tracking-[0.25em] uppercase text-cream-500 mb-1">
                {origin.region}
              </div>
              <div className="font-display text-2xl text-cream-200 mb-2 group-hover:text-cream-50 transition-colors">
                {origin.country}
              </div>
              <div className="font-body text-cream-600 text-xs italic">
                {origin.note}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
