export default function Locations() {
  const cafes = [
    {
      name: 'Indiranagar',
      address: '100 Feet Road, 12th Main, Bangalore 560 038',
      hours: 'Mon–Sun · 7 AM – 9 PM',
      tag: 'Flagship',
      img: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=80&auto=format&fit=crop',
    },
    {
      name: 'Koramangala',
      address: '5th Block, 80 Feet Road, Bangalore 560 034',
      hours: 'Mon–Sun · 7:30 AM – 9:30 PM',
      tag: 'Roastery & Café',
      img: 'https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=800&q=80&auto=format&fit=crop',
    },
    {
      name: 'Whitefield',
      address: 'Forum Neighbourhood Mall, Whitefield, Bangalore 560 066',
      hours: 'Mon–Sun · 8 AM – 10 PM',
      tag: 'New',
      img: 'https://images.unsplash.com/photo-1516139166245-ac7ee0bde4af?w=800&q=80&auto=format&fit=crop',
    },
    {
      name: 'HSR Layout',
      address: 'Sector 1, 27th Main Road, Bangalore 560 102',
      hours: 'Mon–Fri · 7 AM – 8 PM · Weekends 7 AM – 9 PM',
      tag: 'Neighbourhood',
      img: 'https://images.unsplash.com/photo-1525610553991-2bede1a236e2?w=800&q=80&auto=format&fit=crop',
    },
  ]

  return (
    <section id="locations" className="py-28 bg-cream-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="ornament mb-6 max-w-xs">
              <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-espresso-400 whitespace-nowrap">
                Locations
              </span>
            </div>
            <h2 className="font-display text-5xl md:text-6xl text-espresso-600 leading-tight">
              Find your
              <br />
              <em>nearest Grounded.</em>
            </h2>
          </div>
          <p className="font-body text-espresso-400 text-sm leading-relaxed max-w-xs">
            Four cafés across Bangalore, each with its own personality — all
            with the same obsessive commitment to your cup.
          </p>
        </div>

        {/* Cafés grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {cafes.map((cafe) => (
            <div
              key={cafe.name}
              className="group relative overflow-hidden rounded-sm cursor-pointer"
            >
              {/* Image */}
              <div className="img-zoom aspect-[4/3] overflow-hidden">
                <img
                  src={cafe.img}
                  alt={`Grounded ${cafe.name} café`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-espresso-800/80 via-espresso-800/20 to-transparent transition-all duration-300" />

              {/* Bottom content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 text-cream-50">
                <div className="flex items-center gap-3 mb-1">
                  <span className="font-sans text-[9px] tracking-[0.2em] uppercase bg-cream-300/20 text-cream-200 px-2.5 py-1 backdrop-blur-sm border border-cream-300/30">
                    {cafe.tag}
                  </span>
                </div>
                <h3 className="font-display text-3xl font-semibold text-cream-50 mt-2">
                  {cafe.name}
                </h3>
                <p className="font-body text-cream-300 text-sm mt-1 max-h-0 overflow-hidden group-hover:max-h-20 transition-all duration-500">
                  {cafe.address}
                </p>
                <p className="font-sans text-[11px] tracking-wide text-cream-400 mt-2">
                  {cafe.hours}
                </p>
                <div className="mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="font-sans text-[10px] tracking-widest uppercase text-cream-300 border-b border-cream-500 pb-0.5">
                    Get Directions →
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
