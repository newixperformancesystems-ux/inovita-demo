/*
 * Admin panel for review moderation
 * Access: /admin — password protected
 * Can approve or delete pending/approved reviews
 */

import { useState, useEffect } from 'react';
import {
  getAllReviews,
  approveReview,
  deleteReview,
  isAdminLoggedIn,
  adminLogin,
  adminLogout,
  type Review,
} from '@/lib/reviews';
import { useLocation } from 'wouter';

export default function Admin() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [reviews, setReviews] = useState<Review[]>([]);
  const [, navigate] = useLocation();

  useEffect(() => {
    setLoggedIn(isAdminLoggedIn());
  }, []);

  useEffect(() => {
    if (loggedIn) {
      setReviews(getAllReviews());
    }
  }, [loggedIn]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminLogin(password)) {
      setLoggedIn(true);
      setError('');
    } else {
      setError('Neteisingas slaptažodis');
    }
  };

  const handleApprove = (id: string) => {
    approveReview(id);
    setReviews(getAllReviews());
  };

  const handleDelete = (id: string) => {
    if (confirm('Ar tikrai norite ištrinti šį atsiliepimą?')) {
      deleteReview(id);
      setReviews(getAllReviews());
    }
  };

  const handleLogout = () => {
    adminLogout();
    setLoggedIn(false);
    navigate('/');
  };

  const pending = reviews.filter((r) => !r.approved);
  const approved = reviews.filter((r) => r.approved);

  if (!loggedIn) {
    return (
      <div className="min-h-screen bg-[#0D0D0D] flex items-center justify-center px-4">
        <div className="w-full max-w-sm">
          <div className="text-center mb-8">
            <h1 className="font-display text-4xl font-light text-white mb-2">
              Admin <span className="text-[#C9A96E]">Panelis</span>
            </h1>
            <p className="text-white/40 text-sm font-light">Studio Noir atsiliepimų valdymas</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Slaptažodis"
              className="w-full bg-transparent border border-white/15 text-white px-4 py-3 text-sm font-light focus:outline-none focus:border-[#C9A96E] transition-colors placeholder:text-white/30"
            />
            {error && <p className="text-red-400 text-xs">{error}</p>}
            <button
              type="submit"
              className="w-full py-3 bg-[#C9A96E] text-[#0D0D0D] text-xs font-medium tracking-[0.2em] uppercase hover:bg-[#E0C088] transition-colors"
            >
              Prisijungti
            </button>
          </form>
          <p className="text-white/20 text-xs text-center mt-6">Demo slaptažodis: admin2026</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0D0D0D] py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <h1 className="font-display text-4xl font-light text-white">
              Atsiliepimų <span className="text-[#C9A96E]">valdymas</span>
            </h1>
            <p className="text-white/40 text-sm font-light mt-1">
              Laukiama: {pending.length} · Patvirtinta: {approved.length}
            </p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => navigate('/')}
              className="px-4 py-2 border border-white/15 text-white/50 text-xs tracking-[0.15em] uppercase hover:border-white/30 hover:text-white/70 transition-colors"
            >
              ← Grįžti
            </button>
            <button
              onClick={handleLogout}
              className="px-4 py-2 border border-white/15 text-white/50 text-xs tracking-[0.15em] uppercase hover:border-red-500/50 hover:text-red-400 transition-colors"
            >
              Atsijungti
            </button>
          </div>
        </div>

        {/* Pending reviews */}
        {pending.length > 0 && (
          <div className="mb-12">
            <h2 className="font-display text-2xl font-light text-[#C9A96E] mb-6 pb-3 border-b border-white/10">
              Laukia patvirtinimo ({pending.length})
            </h2>
            <div className="space-y-4">
              {pending.map((review) => (
                <div key={review.id} className="p-6 border border-[#C9A96E]/20 bg-[#111111]">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-white font-medium text-sm">{review.name}</span>
                        <span className="text-white/30 text-xs">{review.date}</span>
                        <span className="text-[#C9A96E] text-sm">{'★'.repeat(review.rating)}</span>
                      </div>
                      <p className="text-white/60 text-sm font-light italic">"{review.text}"</p>
                    </div>
                    <div className="flex gap-2 flex-shrink-0">
                      <button
                        onClick={() => handleApprove(review.id)}
                        className="px-4 py-2 bg-[#C9A96E] text-[#0D0D0D] text-xs font-medium tracking-[0.1em] uppercase hover:bg-[#E0C088] transition-colors"
                      >
                        ✓ Patvirtinti
                      </button>
                      <button
                        onClick={() => handleDelete(review.id)}
                        className="px-4 py-2 border border-red-500/30 text-red-400 text-xs font-medium tracking-[0.1em] uppercase hover:bg-red-500/10 transition-colors"
                      >
                        ✕ Ištrinti
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Approved reviews */}
        <div>
          <h2 className="font-display text-2xl font-light text-white mb-6 pb-3 border-b border-white/10">
            Patvirtinti atsiliepimai ({approved.length})
          </h2>
          {approved.length === 0 ? (
            <p className="text-white/30 text-sm font-light py-8 text-center">Patvirtintų atsiliepimų nėra</p>
          ) : (
            <div className="space-y-3">
              {approved.map((review) => (
                <div key={review.id} className="p-5 border border-white/8 bg-[#111111] flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <span className="text-white font-medium text-sm">{review.name}</span>
                      <span className="text-white/30 text-xs">{review.date}</span>
                      <span className="text-[#C9A96E] text-sm">{'★'.repeat(review.rating)}</span>
                    </div>
                    <p className="text-white/50 text-sm font-light italic">"{review.text}"</p>
                  </div>
                  <button
                    onClick={() => handleDelete(review.id)}
                    className="px-3 py-1.5 border border-red-500/20 text-red-400/60 text-xs tracking-[0.1em] uppercase hover:border-red-500/50 hover:text-red-400 transition-colors flex-shrink-0"
                  >
                    Ištrinti
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
