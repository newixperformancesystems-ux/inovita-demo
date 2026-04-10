/*
 * DESIGN: Dark Luxury Barber — Hero Section
 * Full-bleed background image, dramatic overlay, large serif headline
 * White text on dark image. Gold CTA button.
 */

import { useEffect, useState } from 'react';

export default function HeroSection() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-start overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://d2xsxph8kpxj0f.cloudfront.net/310519663477852781/FHTpHEcesH2egFkAWL23yC/hero-bg-EmdhLh7Ryk4m7yvgVfnMH4.webp')`,
        }}
      />

      {/* Dark gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0D0D0D]/90 via-[#0D0D0D]/60 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/80 via-transparent to-[#0D0D0D]/30" />

      {/* Content */}
      <div className="relative z-10 container">
        <div className="max-w-2xl">
          {/* Label */}
          <div
            className={`section-label mb-6 transition-all duration-700 delay-200 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Premium kirpykla · Elektrėnai
          </div>

          {/* Main headline */}
          <h1
            className={`font-display text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-light text-white leading-[1.05] mb-6 transition-all duration-700 delay-300 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            Jūsų stilius —<br />
            <em className="text-[#C9A96E] not-italic">mūsų menas</em>
          </h1>

          {/* Subtitle */}
          <p
            className={`text-white/70 text-lg font-light leading-relaxed mb-10 max-w-md transition-all duration-700 delay-400 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Profesionalūs kirpėjai, individualus požiūris ir išskirtinė atmosfera. Rezervuokite vizitą internetu.
          </p>

          {/* CTAs */}
          <div
            className={`flex flex-col sm:flex-row gap-4 transition-all duration-700 delay-500 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <button
              onClick={() => scrollTo('#rezervacija')}
              className="px-8 py-4 bg-[#C9A96E] text-[#0D0D0D] text-sm font-medium tracking-[0.2em] uppercase hover:bg-[#E0C088] transition-all duration-300 hover:shadow-[0_0_30px_rgba(201,169,110,0.3)]"
            >
              Rezervuoti vizitą
            </button>
            <button
              onClick={() => scrollTo('#paslaugos')}
              className="px-8 py-4 border border-white/30 text-white text-sm font-medium tracking-[0.2em] uppercase hover:border-[#C9A96E] hover:text-[#C9A96E] transition-all duration-300"
            >
              Paslaugos
            </button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
        <span className="text-white text-xs tracking-[0.2em] uppercase">Slinkti</span>
        <div className="w-px h-12 bg-gradient-to-b from-white to-transparent animate-pulse" />
      </div>
    </section>
  );
}
