export default function Journal() {
  const posts = [
    {
      category: 'Origin Stories',
      title: 'Walking the Coffee Trails of Yirgacheffe',
      excerpt:
        'What happens when you follow a bean from the cherry on the branch all the way to your cup? We went to find out.',
      date: 'Apr 12, 2025',
      readTime: '6 min',
      img: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=700&q=80&auto=format&fit=crop',
    },
    {
      category: 'Craft',
      title: 'The Art of Dialling In an Espresso',
      excerpt:
        'Dose, yield, time — the three variables that baristas obsess over, and why a tenth of a gram can change everything.',
      date: 'Mar 28, 2025',
      readTime: '8 min',
      img: 'https://images.unsplash.com/photo-1611854779393-1b2da9d400fe?w=700&q=80&auto=format&fit=crop',
    },
    {
      category: 'Recipes',
      title: 'Cold Brew at Home: The 18-Hour Method',
      excerpt:
        'Our head barista Priya walks through the exact process we use in-store, adapted for your kitchen.',
      date: 'Mar 10, 2025',
      readTime: '5 min',
      img: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=700&q=80&auto=format&fit=crop',
    },
  ]

  return (
    <section id="journal" className="py-28 bg-cream-100">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="ornament mb-6 max-w-xs">
              <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-espresso-400 whitespace-nowrap">
                The Journal
              </span>
            </div>
            <h2 className="font-display text-5xl md:text-6xl text-espresso-600 leading-tight">
              Stories from
              <br />
              <em>the cup.</em>
            </h2>
          </div>
          <a
            href="#journal"
            className="font-sans text-xs tracking-widest uppercase text-espresso-500 border-b border-espresso-300 pb-0.5 hover:text-espresso-700 hover:border-espresso-500 transition-colors self-start md:self-end"
          >
            View all posts →
          </a>
        </div>

        {/* Posts */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post) => (
            <article key={post.title} className="group cursor-pointer">
              {/* Image */}
              <div className="img-zoom aspect-[3/2] overflow-hidden rounded-sm mb-5">
                <img
                  src={post.img}
                  alt={post.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              {/* Meta */}
              <div className="flex items-center gap-3 mb-3">
                <span className="font-sans text-[9px] tracking-[0.2em] uppercase text-espresso-400">
                  {post.category}
                </span>
                <span className="text-espresso-300">·</span>
                <span className="font-sans text-[9px] tracking-[0.1em] text-espresso-300">
                  {post.readTime} read
                </span>
              </div>

              {/* Title */}
              <h3 className="font-display text-2xl text-espresso-700 leading-snug mb-3 group-hover:text-espresso-500 transition-colors">
                {post.title}
              </h3>

              {/* Excerpt */}
              <p className="font-body text-espresso-400 text-sm leading-relaxed mb-4">
                {post.excerpt}
              </p>

              {/* Date + link */}
              <div className="flex items-center justify-between">
                <span className="font-sans text-[10px] tracking-wide text-espresso-300">
                  {post.date}
                </span>
                <span className="font-sans text-[10px] tracking-widest uppercase text-espresso-500 border-b border-transparent group-hover:border-espresso-400 pb-0.5 transition-all">
                  Read →
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
