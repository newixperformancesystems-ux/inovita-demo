/*
 * DESIGN: Dark Luxury Barber — Booking Section
 * Cal.com embed centered on dark textured background
 * Gold accent headline, clean iframe integration
 */

import { useEffect, useRef } from 'react';

export default function BookingSection() {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const applyFilter = () => {
      if (iframeRef.current) {
        if (window.innerWidth <= 768) {
          iframeRef.current.style.filter = 'invert(1) hue-rotate(180deg)';
        } else {
          iframeRef.current.style.filter = 'none';
        }
      }
    };
    applyFilter();
    window.addEventListener('resize', applyFilter);
    return () => window.removeEventListener('resize', applyFilter);
  }, []);
  return (
    <section id="rezervacija" className="relative py-24 bg-[#0D0D0D] overflow-hidden">
      {/* Subtle background texture */}
      <div
        className="absolute inset-0 opacity-20 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://d2xsxph8kpxj0f.cloudfront.net/310519663477852781/FHTpHEcesH2egFkAWL23yC/texture-bg-iJJWrUdt5xnmZSbvhqFHZJ.webp')`,
        }}
      />

      <div className="relative z-10 container">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="section-label mb-4">Rezervacija</div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-light text-white mb-4">
            Rezervuokite <em className="text-[#C9A96E]">vizitą</em>
          </h2>
          <div className="gold-line w-24 mx-auto mb-6" />
          <p className="text-white/60 font-light max-w-md mx-auto">
            Pasirinkite patogų laiką ir rezervuokite vizitą tiesiogiai internetu.
          </p>
        </div>

        {/* Cal.com embed */}
        <div className="max-w-4xl mx-auto rounded-sm overflow-hidden border border-white/10 shadow-[0_0_60px_rgba(201,169,110,0.08)] booking-iframe-wrapper">
          <iframe
            ref={iframeRef}
            src="https://book.inovita.lt/admin/demo?user=admin&theme=dark"
            width="100%"
            frameBorder="0"
            title="Rezervacijos kalendorius"
            className="w-full"
            style={{ height: 'clamp(500px, 80vw, 700px)', minHeight: '500px', display: 'block' }}
          />
        </div>
      </div>
    </section>
  );
}
