/*
 * DESIGN: Dark Luxury Barber — Contact & Hours Section
 * Split layout: left = hours + contact info, right = Google Maps embed
 * Dark background, gold accents on open/closed status
 */


const hours = [
  { day: 'Pirmadienis', time: '09:00–19:00', open: true },
  { day: 'Antradienis', time: '09:00–19:00', open: true },
  { day: 'Trečiadienis', time: '09:00–19:00', open: true },
  { day: 'Ketvirtadienis', time: '09:00–19:00', open: true },
  { day: 'Penktadienis', time: '09:00–20:00', open: true },
  { day: 'Šeštadienis', time: '09:00–17:00', open: true },
  { day: 'Sekmadienis', time: 'Uždaryta', open: false },
];

const today = new Date().getDay(); // 0=Sun, 1=Mon...
const todayIndex = today === 0 ? 6 : today - 1;

export default function ContactSection() {
  return (
    <section id="kontaktai" className="py-24 bg-[#0D0D0D]">
      <div className="container">
        {/* Header */}
        <div className="mb-16">
          <div className="section-label mb-4">Kontaktai</div>
          <h2 className="font-display text-3xl md:text-5xl lg:text-6xl font-light text-white">
            Darbo laikas &amp; <em className="text-[#C9A96E]">kontaktai</em>
          </h2>
          <div className="gold-line mt-8" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left: Hours + Contact */}
          <div className="space-y-12">
            {/* Hours */}
            <div>
              <h3 className="font-display text-2xl font-light text-[#C9A96E] mb-6">Darbo valandos</h3>
              <div className="space-y-3">
                {hours.map((h, i) => (
                  <div
                    key={i}
                    className={`flex items-center justify-between py-2 border-b border-white/5 ${
                      i === todayIndex ? 'opacity-100' : 'opacity-60'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {i === todayIndex && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C9A96E] flex-shrink-0" />
                      )}
                      {i !== todayIndex && <span className="w-1.5 h-1.5 flex-shrink-0" />}
                      <span className={`text-sm font-light ${i === todayIndex ? 'text-white' : 'text-white/60'}`}>
                        {h.day}
                        {i === todayIndex && (
                          <span className="ml-2 text-[#C9A96E] text-xs tracking-[0.1em]">(šiandien)</span>
                        )}
                      </span>
                    </div>
                    <span
                      className={`text-sm font-medium ${
                        h.open ? (i === todayIndex ? 'text-[#C9A96E]' : 'text-white/50') : 'text-white/30'
                      }`}
                    >
                      {h.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact info */}
            <div>
              <h3 className="font-display text-2xl font-light text-[#C9A96E] mb-6">Kontaktai</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <span className="text-[#C9A96E] text-xs tracking-[0.2em] uppercase mt-0.5 w-20 flex-shrink-0">Adresas</span>
                  <span className="text-white/70 text-sm font-light">Draugystės g. 13, Elektrėnai</span>
                </div>
                <div className="flex items-start gap-4">
                  <span className="text-[#C9A96E] text-xs tracking-[0.2em] uppercase mt-0.5 w-20 flex-shrink-0">Tel.</span>
                  <a href="tel:+37060000000" className="text-white/70 text-sm font-light hover:text-[#C9A96E] transition-colors">
                    +370 600 00000
                  </a>
                </div>
                <div className="flex items-start gap-4">
                  <span className="text-[#C9A96E] text-xs tracking-[0.2em] uppercase mt-0.5 w-20 flex-shrink-0">El. paštas</span>
                  <a href="mailto:info@studionoir.lt" className="text-white/70 text-sm font-light hover:text-[#C9A96E] transition-colors">
                    info@studionoir.lt
                  </a>
                </div>
                <div className="flex items-start gap-4">
                  <span className="text-[#C9A96E] text-xs tracking-[0.2em] uppercase mt-0.5 w-20 flex-shrink-0">Facebook</span>
                  <a href="#" className="text-white/70 text-sm font-light hover:text-[#C9A96E] transition-colors">
                    Studio Noir
                  </a>
                </div>
                <div className="flex items-start gap-4">
                  <span className="text-[#C9A96E] text-xs tracking-[0.2em] uppercase mt-0.5 w-20 flex-shrink-0">Instagram</span>
                  <a href="#" className="text-white/70 text-sm font-light hover:text-[#C9A96E] transition-colors">
                    @studio.noir
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Map */}
          <div className="relative">
            <div className="h-full min-h-[400px] border border-white/10 overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2299.5!2d24.7647!3d54.7883!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x46e0a5e5e5e5e5e5%3A0x0!2sDraugyst%C4%97s+g.+13%2C+Elektr%C4%97nai!5e0!3m2!1slt!2slt!4v1"
                width="100%"
                height="500"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Studio Noir žemėlapis"
                className="w-full h-full min-h-[400px]"
              />
            </div>
            {/* Map overlay label */}
            <div className="absolute bottom-4 left-4 bg-[#0D0D0D]/90 backdrop-blur-sm border border-[#C9A96E]/30 px-4 py-2">
              <p className="text-white text-sm font-light">Studio Noir</p>
              <p className="text-[#C9A96E] text-xs tracking-[0.1em]">Draugystės g. 13, Elektrėnai</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
