/*
 * DESIGN: Dark Luxury Barber — Services Section
 * Dark graphite cards with gold accents, Unsplash images for each service
 * Asymmetric grid layout, hover reveal effects
 */

const services = [
  {
    title: 'Vyriškas kirpimas',
    description: 'Šiuolaikiniai vyriški kirpimai – nuo klasikinių iki modernių fade stiliaus kirpimų. Individualiai pritaikyta kiekvienam.',
    image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=600&q=80',
    duration: '45 min',
  },
  {
    title: 'Moteriškas kirpimas',
    description: 'Individualiai parinkti kirpimai pagal plaukų tipą, veido formą ir norimą stilių. Konsultacija įskaičiuota.',
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&q=80',
    duration: '60 min',
  },
  {
    title: 'Plaukų dažymas',
    description: 'Profesionalus dažymas – nuo natūralių atspalvių iki modernaus balayage ar sruogų. Naudojamos aukštos kokybės priemonės.',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80',
    duration: '90–180 min',
  },
  {
    title: 'Keratino procedūra',
    description: 'Plaukų atstatymo procedūra, suteikianti glotnumą, blizgesį ir mažinanti pūtimąsi. Rezultatas trunka iki 3 mėnesių.',
    image: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=600&q=80',
    duration: '120 min',
  },
  {
    title: 'Kirpimas + dažymas',
    description: 'Kompleksinis pasiūlymas – kirpimas ir dažymas vieno vizito metu. Sutaupykite laiko ir gaukite visapusišką transformaciją.',
    image: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=600&q=80',
    duration: '2–3 val.',
  },
  {
    title: 'Vaikų kirpimas',
    description: 'Malonus ir greitas kirpimas mažiesiems. Draugiška atmosfera, kantrūs meistrai. Tinka vaikams iki 12 metų amžiaus.',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663477852781/FHTpHEcesH2egFkAWL23yC/child-haircut_2c036177.jpeg',
    duration: '30 min',
  },
];

export default function ServicesSection() {
  return (
    <section id="paslaugos" className="py-24 bg-[#111111]">
      <div className="container">
        {/* Header */}
        <div className="mb-16">
          <div className="section-label mb-4">Paslaugos</div>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-light text-white">
              Ką mes <em className="text-[#C9A96E]">siūlome</em>
            </h2>
            <p className="text-white/50 font-light max-w-xs text-sm leading-relaxed">
              Kiekviena paslauga atliekama su meile ir profesionalumu
            </p>
          </div>
          <div className="gold-line mt-8" />
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5">
          {services.map((service, i) => (
            <div
              key={i}
              className="group relative bg-[#111111] overflow-hidden hover:bg-[#161616] transition-colors duration-500"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent" />
                {/* Duration badge */}
                <div className="absolute top-4 right-4 px-3 py-1 bg-[#0D0D0D]/80 backdrop-blur-sm border border-[#C9A96E]/30 text-[#C9A96E] text-xs tracking-[0.15em]">
                  {service.duration}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-display text-2xl font-light text-white mb-3 group-hover:text-[#C9A96E] transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-white/50 text-sm font-light leading-relaxed">
                  {service.description}
                </p>
                {/* Gold line reveal on hover */}
                <div className="mt-4 h-px bg-[#C9A96E]/0 group-hover:bg-[#C9A96E]/40 transition-all duration-500" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
