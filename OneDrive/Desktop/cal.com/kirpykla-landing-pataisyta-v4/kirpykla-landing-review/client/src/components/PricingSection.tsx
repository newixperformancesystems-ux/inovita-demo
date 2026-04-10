/*
 * DESIGN: Dark Luxury Barber — Pricing Section
 * Two-column layout: Kirpimo paslaugos + Dažymas
 * Dark background, gold price highlights, clean list style
 */

const pricingCategories = [
  {
    category: 'Kirpimo paslaugos',
    items: [
      { name: 'Moteriškas kirpimas', price: '30–80€' },
      { name: 'Vyriškas kirpimas', price: '20–40€' },
      { name: 'Vaikų kirpimas (iki 12 m.)', price: '15–25€' },
      { name: 'Kirpimas + plaukų džiovinimas', price: '40–90€' },
      { name: 'Kirpimas + šukuosena', price: '50–110€' },
    ],
  },
  {
    category: 'Dažymas',
    items: [
      { name: 'Kirpimas + dažymas', price: '50–160€' },
      { name: 'Balayage / Sruogos', price: '80–200€' },
      { name: 'Pilnas dažymas', price: '40–90€' },
      { name: 'Šaknų dažymas', price: '30–60€' },
      { name: 'Toning / Tonizavimas', price: '25–50€' },
    ],
  },
  {
    category: 'Procedūros',
    items: [
      { name: 'Keratino procedūra', price: '80–180€' },
      { name: 'Botox plaukams', price: '60–130€' },
      { name: 'Giluminis drėkinimas', price: '30–50€' },
      { name: 'Plaukų laminacija', price: '50–100€' },
    ],
  },
];

export default function PricingSection() {
  return (
    <section id="kainos" className="py-24 bg-[#111111]">
      <div className="container">
        {/* Header */}
        <div className="mb-16">
          <div className="section-label mb-4">Kainininkas</div>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-light text-white">
              Paslaugų <em className="text-[#C9A96E]">kainos</em>
            </h2>
            <p className="text-white/40 text-xs tracking-[0.1em] max-w-xs">
              * Tikslios kainos nustatomos konsultacijos metu
            </p>
          </div>
          <div className="gold-line mt-8" />
        </div>

        {/* Pricing grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {pricingCategories.map((cat, ci) => (
            <div key={ci}>
              <h3 className="font-display text-2xl font-light text-[#C9A96E] mb-6 pb-4 border-b border-white/10">
                {cat.category}
              </h3>
              <div className="space-y-4">
                {cat.items.map((item, ii) => (
                  <div key={ii} className="flex items-center justify-between gap-4 group">
                    <span className="text-white/70 text-sm font-light group-hover:text-white transition-colors duration-200">
                      {item.name}
                    </span>
                    <div className="flex-1 h-px bg-white/10 mx-2" />
                    <span className="text-[#C9A96E] text-sm font-medium whitespace-nowrap">
                      {item.price}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Note */}
        <div className="mt-16 p-6 border border-white/10 bg-white/[0.02]">
          <p className="text-white/50 text-sm font-light text-center leading-relaxed">
            Visos kainos yra orientacinės ir gali skirtis priklausomai nuo plaukų ilgio, storio ir norimo rezultato.
            Tikslią kainą meistras nustatys konsultacijos metu. Rezervuodami vizitą galite iš anksto pasiteirauti.
          </p>
        </div>
      </div>
    </section>
  );
}
