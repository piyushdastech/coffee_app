export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-espresso-700 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        {/* Top grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="mb-4">
              <div className="font-display text-2xl font-semibold text-cream-100">
                Grounded
              </div>
              <div className="font-sans text-[9px] tracking-[0.25em] uppercase text-cream-500 mt-0.5">
                Specialty Coffee
              </div>
            </div>
            <p className="font-body text-cream-500 text-sm leading-relaxed">
              Honest coffee, sourced with care and roasted in Bangalore.
            </p>

            {/* Socials */}
            <div className="flex gap-5 mt-6">
              {['Instagram', 'Twitter', 'LinkedIn'].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="font-sans text-[9px] tracking-widest uppercase text-cream-500 hover:text-cream-300 transition-colors"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Menu */}
          <div>
            <h4 className="font-sans text-[9px] tracking-[0.25em] uppercase text-cream-500 mb-5">
              Menu
            </h4>
            <ul className="space-y-3">
              {['Espresso Bar', 'Pour Over', 'Milk Drinks', 'Specials', 'Merchandise'].map(
                (item) => (
                  <li key={item}>
                    <a
                      href="#menu"
                      className="font-body text-sm text-cream-400 hover:text-cream-200 transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-sans text-[9px] tracking-[0.25em] uppercase text-cream-500 mb-5">
              Company
            </h4>
            <ul className="space-y-3">
              {['Our Story', 'The Roastery', 'Sustainability', 'Careers', 'Press'].map(
                (item) => (
                  <li key={item}>
                    <a
                      href="#story"
                      className="font-body text-sm text-cream-400 hover:text-cream-200 transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-sans text-[9px] tracking-[0.25em] uppercase text-cream-500 mb-5">
              Get in Touch
            </h4>
            <ul className="space-y-3 font-body text-sm text-cream-400">
              <li>hello@groundedcoffee.in</li>
              <li>+91 98765 43210</li>
              <li className="pt-2 leading-relaxed">
                100 Feet Road, Indiranagar
                <br />
                Bangalore 560 038
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-cream-600/20 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-sans text-[10px] tracking-wide text-cream-600">
            © {year} Grounded Coffee Pvt. Ltd. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Refund Policy'].map((link) => (
              <a
                key={link}
                href="#"
                className="font-sans text-[10px] tracking-wide text-cream-600 hover:text-cream-400 transition-colors"
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
