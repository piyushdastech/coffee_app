import { useState } from 'react'

// Each item has a carefully chosen Unsplash image that matches the coffee type
const menuData = {
  Espresso: [
    {
      name: 'Espresso',
      desc: 'A concentrated single shot of pure espresso. Bright, intense, and complex — the foundation of everything we do.',
      price: '₹180',
      tag: 'Classic',
      // Small ceramic espresso cup with crema on top
      img: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=600&q=80&auto=format&fit=crop',
    },
    {
      name: 'Double Espresso',
      desc: 'Two shots pulled together for a bolder, richer expression. Perfect for the purist who wants more.',
      price: '₹220',
      tag: 'Strong',
      // Two espresso shots in a glass
      img: 'https://images.unsplash.com/photo-1596952954288-16862d37405b?w=600&q=80&auto=format&fit=crop',
    },
    {
      name: 'Macchiato',
      desc: 'Espresso "stained" with a dollop of velvety steamed milk foam. Italian for marked — minimally, perfectly.',
      price: '₹210',
      tag: 'Delicate',
      // Macchiato in small glass with foam mark
      img: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600&q=80&auto=format&fit=crop',
    },
    {
      name: 'Cortado',
      desc: 'Equal parts espresso and warm milk, served in a small glass. Spanish in origin, universal in appeal.',
      price: '₹230',
      tag: 'Balanced',
      // Small glass with espresso and milk
      img: 'https://images.unsplash.com/photo-1497515114629-f71d768fd07c?w=600&q=80&auto=format&fit=crop',
    },
    {
      name: 'Ristretto',
      desc: 'A shorter, more concentrated pull with less water — sweeter and more aromatic than a standard espresso.',
      price: '₹200',
      tag: 'Intense',
      // Very small shot in tiny cup
      img: 'https://images.unsplash.com/photo-1519082274554-1ca37f95f1ab?w=600&q=80&auto=format&fit=crop',
    },
  ],
  'Milk Drinks': [
    {
      name: 'Flat White',
      desc: 'Velvety microfoam poured over a double ristretto. Originally from Down Under, now a global staple for good reason.',
      price: '₹280',
      tag: 'Smooth',
      // Flat white with latte art in ceramic cup
      img: 'https://images.unsplash.com/photo-1534040385115-33dcb3acba5b?w=600&q=80&auto=format&fit=crop',
    },
    {
      name: 'Latte',
      desc: 'Espresso with steamed whole milk and a thin layer of silky foam. Our baristas pour beautiful rosettes on every cup.',
      price: '₹290',
      tag: 'Crowd Fav',
      // Latte art in a white cup
      img: 'https://images.unsplash.com/photo-1561882468-9110e03e0f78?w=600&q=80&auto=format&fit=crop',
    },
    {
      name: 'Cappuccino',
      desc: 'The holy trinity: equal thirds of espresso, steamed milk, and thick foam. A morning ritual that never gets old.',
      price: '₹270',
      tag: 'Classic',
      // Cappuccino with thick foam in ceramic cup
      img: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600&q=80&auto=format&fit=crop',
    },
    {
      name: 'Oat Latte',
      desc: 'Our house espresso with oat milk for a naturally creamy, subtly sweet profile. Dairy-free and delicious.',
      price: '₹320',
      tag: 'Plant-based',
      // Oat milk latte in a cup
      img: 'https://images.unsplash.com/photo-1569397288884-4d43d6738fbd?w=600&q=80&auto=format&fit=crop',
    },
    {
      name: 'Piccolo',
      desc: 'A ristretto in a small latte glass topped with full-cream steamed milk. Tiny but mighty.',
      price: '₹240',
      tag: 'Small & Bold',
      // Small espresso and milk drink in a glass
      img: 'https://images.unsplash.com/photo-1611854779393-1b2da9d400fe?w=600&q=80&auto=format&fit=crop',
    },
  ],
  'Pour Over': [
    {
      name: 'V60',
      desc: 'Hand-poured through a Hario V60. Light, tea-like clarity that lets the bean's origin shine through every sip.',
      price: '₹320',
      tag: 'Filter',
      // V60 pour over with clear glass
      img: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80&auto=format&fit=crop',
    },
    {
      name: 'Chemex',
      desc: 'A slow, meditative pour through thick bonded paper. Exceptionally clean, full-bodied, and elegant.',
      price: '₹350',
      tag: 'Filter',
      // Chemex on a table
      img: 'https://images.unsplash.com/photo-1516743619420-154b70a65fea?w=600&q=80&auto=format&fit=crop',
    },
    {
      name: 'Aeropress',
      desc: 'Versatile, forgiving, and surprisingly nuanced. We brew ours inverted for a full immersion extraction.',
      price: '₹290',
      tag: 'Immersion',
      // Aeropress brewing setup
      img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80&auto=format&fit=crop',
    },
    {
      name: 'Cold Brew',
      desc: 'Steeped for 18 hours in cold water, never touching heat. Smooth, low-acidity, with a deep chocolatey body.',
      price: '₹310',
      tag: 'Cold',
      // Cold brew in a glass with ice
      img: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&q=80&auto=format&fit=crop',
    },
    {
      name: 'Siphon Brew',
      desc: 'Theatre and science in one. Vacuum-brewed at the table — a theatrical, exceptionally clear cup.',
      price: '₹400',
      tag: 'Signature',
      // Siphon/vacuum coffee brewer
      img: 'https://images.unsplash.com/photo-1512568400610-62da28bc8a13?w=600&q=80&auto=format&fit=crop',
    },
  ],
  Specials: [
    {
      name: 'Honey Lavender Latte',
      desc: 'Espresso with house-made lavender syrup, raw honey, and steamed oat milk. Floral, soothing, and seasonal.',
      price: '₹360',
      tag: 'Seasonal',
      // Lavender latte with purple hue and honey
      img: 'https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?w=600&q=80&auto=format&fit=crop',
    },
    {
      name: 'Dalgona Coffee',
      desc: 'Whipped instant coffee clouds over chilled milk. A Korean-inspired modern classic we can't take off the menu.',
      price: '₹340',
      tag: 'Trending',
      // Dalgona coffee in a glass with whipped foam on top
      img: 'https://images.unsplash.com/photo-1590080876351-41d8f56a6f27?w=600&q=80&auto=format&fit=crop',
    },
    {
      name: 'Spanish Latte',
      desc: 'Espresso over condensed milk topped with steamed milk. Indulgently sweet and incredibly smooth.',
      price: '₹350',
      tag: 'Indulgent',
      // Iced latte with condensed milk swirling in glass
      img: 'https://images.unsplash.com/photo-1551030173-122aabc4489c?w=600&q=80&auto=format&fit=crop',
    },
    {
      name: 'Affogato',
      desc: 'A scoop of vanilla bean gelato "drowned" in a hot double espresso. Dessert and coffee in one perfect glass.',
      price: '₹380',
      tag: 'Dessert',
      // Ice cream with espresso poured over — affogato
      img: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=600&q=80&auto=format&fit=crop',
    },
    {
      name: 'Iced Brown Sugar Latte',
      desc: 'Brown sugar syrup, cinnamon, espresso over ice, finished with oat milk. Our most-Instagrammed order.',
      price: '₹370',
      tag: 'Iced',
      // Iced latte with brown tones and ice cubes
      img: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=600&q=80&auto=format&fit=crop',
    },
  ],
}

export default function Menu() {
  const categories = Object.keys(menuData)
  const [active, setActive] = useState(categories[0])

  return (
    <section id="menu" className="py-28 bg-cream-100">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="ornament mb-6 max-w-xs mx-auto">
            <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-espresso-400 whitespace-nowrap">
              The Menu
            </span>
          </div>
          <h2 className="font-display text-5xl md:text-6xl text-espresso-600 leading-tight">
            Crafted for
            <br />
            <em>every palate.</em>
          </h2>
          <p className="font-body text-espresso-400 mt-4 max-w-md mx-auto leading-relaxed">
            From a precise single-origin pour-over to a comforting oat latte —
            there is a cup here for every mood and moment.
          </p>
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`font-sans text-xs tracking-widest uppercase px-6 py-3 border transition-all duration-300 ${
                active === cat
                  ? 'bg-espresso-600 text-cream-50 border-espresso-600'
                  : 'bg-transparent text-espresso-500 border-espresso-300 hover:border-espresso-500'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {menuData[active].map((item, i) => (
            <MenuCard key={item.name} item={item} index={i} />
          ))}
        </div>

        {/* Bottom note */}
        <p className="text-center font-sans text-[11px] tracking-widest uppercase text-espresso-300 mt-16">
          All prices include GST · Oat & Almond milk available for most drinks
        </p>
      </div>
    </section>
  )
}

function MenuCard({ item, index }) {
  return (
    <div
      className="bg-cream-50 group overflow-hidden rounded-sm shadow-sm hover:shadow-md transition-all duration-300"
      style={{
        animationDelay: `${index * 0.08}s`,
      }}
    >
      {/* Image */}
      <div className="img-zoom aspect-[4/3] overflow-hidden relative">
        <img
          src={item.img}
          alt={`${item.name} — ${item.desc.slice(0, 40)}`}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso-700/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        {/* Tag */}
        <span className="absolute top-3 left-3 font-sans text-[9px] tracking-[0.2em] uppercase bg-cream-50/90 text-espresso-600 px-2.5 py-1 backdrop-blur-sm">
          {item.tag}
        </span>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-display text-xl text-espresso-700 leading-tight">
            {item.name}
          </h3>
          <span className="font-sans text-sm font-medium text-espresso-500 shrink-0 pt-0.5">
            {item.price}
          </span>
        </div>
        <p className="font-body text-espresso-400 text-sm leading-relaxed">
          {item.desc}
        </p>
        <button className="mt-4 font-sans text-[10px] tracking-widest uppercase text-espresso-500 border-b border-transparent hover:border-espresso-400 hover:text-espresso-700 transition-colors pb-0.5">
          Add to order →
        </button>
      </div>
    </div>
  )
}
