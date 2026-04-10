/*
 * DESIGN: Dark Luxury Barber — Reviews Section
 * Dark cards with gold star ratings, review submission form
 * Moderation: new reviews stored as pending, admin can approve/delete
 */

import { useState, useEffect } from 'react';
import { getApprovedReviews, submitReview, type Review } from '@/lib/reviews';

function StarRating({ rating, interactive = false, onChange }: {
  rating: number;
  interactive?: boolean;
  onChange?: (r: number) => void;
}) {
  const [hovered, setHovered] = useState(0);
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type={interactive ? 'button' : undefined}
          onClick={() => interactive && onChange?.(star)}
          onMouseEnter={() => interactive && setHovered(star)}
          onMouseLeave={() => interactive && setHovered(0)}
          className={`text-lg transition-colors duration-150 ${
            star <= (hovered || rating) ? 'text-[#C9A96E]' : 'text-white/20'
          } ${interactive ? 'cursor-pointer' : 'cursor-default'}`}
          aria-label={`${star} žvaigždutė`}
        >
          ★
        </button>
      ))}
    </div>
  );
}

export default function ReviewsSection() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [form, setForm] = useState({ name: '', rating: 5, text: '' });
  const [submitted, setSubmitted] = useState(false);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    setReviews(getApprovedReviews());
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.text.trim()) return;
    submitReview(form);
    setSubmitted(true);
    setForm({ name: '', rating: 5, text: '' });
  };

  return (
    <section id="atsiliepimai" className="py-24 bg-[#111111]">
      <div className="container">
        {/* Header */}
        <div className="mb-16">
          <div className="section-label mb-4">Atsiliepimai</div>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-light text-white">
              Klientų <em className="text-[#C9A96E]">nuomonės</em>
            </h2>
            <button
              onClick={() => setShowForm(!showForm)}
              className="px-6 py-3 border border-[#C9A96E]/50 text-[#C9A96E] text-xs font-medium tracking-[0.2em] uppercase hover:bg-[#C9A96E] hover:text-[#0D0D0D] transition-all duration-300 self-start md:self-auto"
            >
              + Palikti atsiliepimą
            </button>
          </div>
          <div className="gold-line mt-8" />
        </div>

        {/* Review form */}
        {showForm && (
          <div className="mb-12 p-8 border border-white/10 bg-[#0D0D0D]">
            {submitted ? (
              <div className="text-center py-8">
                <div className="text-[#C9A96E] text-4xl mb-4">✓</div>
                <h3 className="font-display text-2xl text-white mb-2">Ačiū už atsiliepimą!</h3>
                <p className="text-white/50 text-sm font-light">
                  Jūsų atsiliepimas bus paskelbtas po patvirtinimo.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setShowForm(false); }}
                  className="mt-6 text-[#C9A96E] text-xs tracking-[0.2em] uppercase hover:underline"
                >
                  Uždaryti
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h3 className="font-display text-2xl font-light text-white">Palikite atsiliepimą</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs tracking-[0.15em] uppercase text-white/50 mb-2">
                      Vardas *
                    </label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      required
                      className="w-full bg-transparent border border-white/15 text-white px-4 py-3 text-sm font-light focus:outline-none focus:border-[#C9A96E] transition-colors placeholder:text-white/20"
                      placeholder="Jūsų vardas"
                    />
                  </div>
                  <div>
                    <label className="block text-xs tracking-[0.15em] uppercase text-white/50 mb-2">
                      Įvertinimas *
                    </label>
                    <div className="flex items-center gap-3 py-3">
                      <StarRating
                        rating={form.rating}
                        interactive
                        onChange={(r) => setForm({ ...form, rating: r })}
                      />
                      <span className="text-white/40 text-sm">{form.rating}/5</span>
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-xs tracking-[0.15em] uppercase text-white/50 mb-2">
                    Atsiliepimas *
                  </label>
                  <textarea
                    value={form.text}
                    onChange={(e) => setForm({ ...form, text: e.target.value })}
                    required
                    rows={4}
                    className="w-full bg-transparent border border-white/15 text-white px-4 py-3 text-sm font-light focus:outline-none focus:border-[#C9A96E] transition-colors placeholder:text-white/20 resize-none"
                    placeholder="Pasidalinkite savo patirtimi..."
                  />
                </div>
                <div className="flex gap-4">
                  <button
                    type="submit"
                    className="px-8 py-3 bg-[#C9A96E] text-[#0D0D0D] text-xs font-medium tracking-[0.2em] uppercase hover:bg-[#E0C088] transition-colors"
                  >
                    Siųsti atsiliepimą
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="px-8 py-3 border border-white/15 text-white/50 text-xs font-medium tracking-[0.2em] uppercase hover:border-white/30 hover:text-white/70 transition-colors"
                  >
                    Atšaukti
                  </button>
                </div>
                <p className="text-white/30 text-xs font-light">
                  * Atsiliepimas bus paskelbtas po administratoriaus patvirtinimo.
                </p>
              </form>
            )}
          </div>
        )}

        {/* Reviews grid */}
        {reviews.length === 0 ? (
          <p className="text-white/30 text-center py-12 font-light">Kol kas atsiliepimų nėra. Būkite pirmas!</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review) => (
              <div
                key={review.id}
                className="p-6 border border-white/8 bg-[#0D0D0D] hover:border-[#C9A96E]/20 transition-colors duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#C9A96E]/20 flex items-center justify-center text-[#C9A96E] font-display text-lg font-light">
                      {review.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-white text-sm font-medium">{review.name}</p>
                      <p className="text-white/30 text-xs">{review.date}</p>
                    </div>
                  </div>
                  <StarRating rating={review.rating} />
                </div>
                <p className="text-white/60 text-sm font-light leading-relaxed italic">
                  "{review.text}"
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
