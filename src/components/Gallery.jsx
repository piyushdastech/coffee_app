export default function Gallery() {
  const photos = [
    {
      img: 'https://images.unsplash.com/photo-1507133750040-4a8f57021571?w=600&q=80&auto=format&fit=crop',
      alt: 'Barista pouring latte art',
      span: 'col-span-1 row-span-2',
    },
    {
      img: 'https://images.unsplash.com/photo-1504630083234-14187a9df0f5?w=600&q=80&auto=format&fit=crop',
      alt: 'Coffee being brewed in a pour-over',
      span: 'col-span-1 row-span-1',
    },
    {
      img: 'https://images.unsplash.com/photo-1556742044-3c52d6e88c62?w=600&q=80&auto=format&fit=crop',
      alt: 'Café seating area with plants',
      span: 'col-span-1 row-span-1',
    },
    {
      img: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=600&q=80&auto=format&fit=crop',
      alt: 'Two cups of specialty coffee',
      span: 'col-span-1 row-span-1',
    },
    {
      img: 'https://images.unsplash.com/photo-1464983953574-0892a716854b?w=600&q=80&auto=format&fit=crop',
      alt: 'Coffee beans in hands',
      span: 'col-span-1 row-span-1',
    },
  ]

  return (
    <section className="py-10 bg-cream-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-3 gap-3 h-[560px]">
          {/* First tall image */}
          <div className="img-zoom rounded-sm overflow-hidden row-span-2">
            <img
              src="https://images.unsplash.com/photo-1507133750040-4a8f57021571?w=600&q=80&auto=format&fit=crop"
              alt="Barista pouring latte art with care"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          {/* Top right two */}
          <div className="img-zoom rounded-sm overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1504630083234-14187a9df0f5?w=600&q=80&auto=format&fit=crop"
              alt="Pour over coffee brewing slowly"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="img-zoom rounded-sm overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1556742044-3c52d6e88c62?w=600&q=80&auto=format&fit=crop"
              alt="Cosy café corner with green plants"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          {/* Bottom right two */}
          <div className="img-zoom rounded-sm overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1511920170033-f8396924c348?w=600&q=80&auto=format&fit=crop"
              alt="Two specialty coffee cups side by side"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="img-zoom rounded-sm overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1464983953574-0892a716854b?w=600&q=80&auto=format&fit=crop"
              alt="Fresh coffee beans held in hands"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </div>

        {/* Caption */}
        <p className="text-center font-sans text-[10px] tracking-widest uppercase text-espresso-300 mt-6">
          Tag us @groundedcoffee — we repost our favourites
        </p>
      </div>
    </section>
  )
}
