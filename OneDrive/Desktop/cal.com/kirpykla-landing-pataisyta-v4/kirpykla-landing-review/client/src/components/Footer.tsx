/*
 * DESIGN: Dark Luxury Barber — Footer
 * Three-column layout: brand, navigation, contact
 * Gold divider top, dark background, subtle copyright
 */

export default function Footer() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0A0A0A] border-t border-white/5">
      {/* Gold top line */}
      <div className="gold-line" />

      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {/* Brand */}
          <div>
            <div className="font-display text-3xl font-light text-white mb-4">
              STUDIO <span className="text-[#C9A96E]">NOIR</span>
            </div>
            <p className="text-white/40 text-sm font-light leading-relaxed max-w-xs">
              Premium kirpykla Elektrėnuose. Profesionalumas, stilius ir išskirtinė atmosfera.
            </p>
            <div className="flex gap-4 mt-6">
              <a href="#" className="text-white/30 hover:text-[#C9A96E] transition-colors text-xs tracking-[0.15em] uppercase">
                Facebook
              </a>
              <a href="#" className="text-white/30 hover:text-[#C9A96E] transition-colors text-xs tracking-[0.15em] uppercase">
                Instagram
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="section-label mb-6">Navigacija</h4>
            <nav className="space-y-3">
              {[
                { label: 'Rezervacija', href: '#rezervacija' },
                { label: 'Paslaugos', href: '#paslaugos' },
                { label: 'Galerija', href: '#galerija' },
                { label: 'Kainos', href: '#kainos' },
                { label: 'Kontaktai', href: '#kontaktai' },
                { label: 'Atsiliepimai', href: '#atsiliepimai' },
              ].map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className="block text-white/40 text-sm font-light hover:text-[#C9A96E] transition-colors duration-200"
                >
                  {link.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="section-label mb-6">Kontaktai</h4>
            <div className="space-y-3">
              <p className="text-white/40 text-sm font-light">Draugystės g. 13, Elektrėnai</p>
              <a href="tel:+37060000000" className="block text-white/40 text-sm font-light hover:text-[#C9A96E] transition-colors">
                +370 600 00000
              </a>
              <a href="mailto:info@studionoir.lt" className="block text-white/40 text-sm font-light hover:text-[#C9A96E] transition-colors">
                info@studionoir.lt
              </a>
            </div>
            <div className="mt-8">
              <button
                onClick={() => scrollTo('#rezervacija')}
                className="px-6 py-3 border border-[#C9A96E]/40 text-[#C9A96E] text-xs font-medium tracking-[0.2em] uppercase hover:bg-[#C9A96E] hover:text-[#0D0D0D] transition-all duration-300"
              >
                Rezervuoti vizitą
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="gold-line mt-12 mb-6" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/20 text-xs font-light tracking-[0.1em]">
            © 2026 Studio Noir. Visos teisės saugomos.
          </p>
          <a
            href="/admin"
            className="text-white/15 text-xs font-light hover:text-white/30 transition-colors tracking-[0.1em]"
          >
            Admin
          </a>
        </div>
      </div>
    </footer>
  );
}
