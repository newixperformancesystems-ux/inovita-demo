/*
 * DESIGN: Dark Luxury Barber — Gallery Section
 * Masonry-style grid, dark background, hover zoom + gold overlay
 * Mix of portrait and landscape images for visual rhythm
 */

const galleryImages = [
  {
    src: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663477852781/FHTpHEcesH2egFkAWL23yC/gallery-hero-TEZUGpWgFKTiRZmtKKnnkB.webp',
    alt: 'Vyriškas kirpimas',
    span: 'row-span-2',
  },
  {
    src: 'https://images.unsplash.com/photo-1562004760-aceed7bb0fe3?w=600&q=80',
    alt: 'Plaukų dažymas',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=600&q=80',
    alt: 'Moteriškas kirpimas',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=600&q=80',
    alt: 'Balayage',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?w=600&q=80',
    alt: 'Kirpyklos interjeras',
    span: '',
  },
  {
    src: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663477852781/FHTpHEcesH2egFkAWL23yC/services-bg-U5s7cvoXZYbPB8CpcqRotv.webp',
    alt: 'Salonas',
    span: 'col-span-2',
  },
];

export default function GallerySection() {
  return (
    <section id="galerija" className="py-24 bg-[#0D0D0D]">
      <div className="container">
        {/* Header */}
        <div className="mb-16 text-center">
          <div className="section-label mb-4">Galerija</div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-light text-white mb-4">
            Mūsų <em className="text-[#C9A96E]">darbai</em>
          </h2>
          <div className="gold-line w-24 mx-auto" />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-3">
          {galleryImages.map((img, i) => (
            <div
              key={i}
              className={`group relative overflow-hidden bg-[#1C1C1C] ${img.span}`}
              style={{ aspectRatio: img.span === 'row-span-2' ? '3/4' : img.span === 'col-span-2' ? '16/7' : '4/3' }}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Gold overlay on hover */}
              <div className="absolute inset-0 bg-[#C9A96E]/0 group-hover:bg-[#C9A96E]/10 transition-all duration-500" />
              <div className="absolute inset-0 flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-white text-sm font-light tracking-[0.1em]">{img.alt}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
