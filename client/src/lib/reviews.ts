// Reviews store using localStorage for persistence
// Simulates CMS-like moderation workflow

export interface Review {
  id: string;
  name: string;
  rating: number;
  text: string;
  date: string;
  approved: boolean;
}

const STORAGE_KEY = 'kirpykla_reviews_v2';
const ADMIN_KEY = 'kirpykla_admin';

const defaultReviews: Review[] = [
  {
    id: '1',
    name: 'Emilija K.',
    rating: 5,
    text: 'Nuostabi kirpykla, labai kruopšti ir profesionali. Tikrai grįšiu dar kartą!',
    date: '2026-03-04',
    approved: true,
  },
  {
    id: '2',
    name: 'Mantas V.',
    rating: 5,
    text: 'Kirpausi prieš kelias dienas, forma laikosi, plaukai gražiai krenta. Atrodo natūraliai, ne per daug „padaryta".',
    date: '2026-03-02',
    approved: true,
  },
  {
    id: '3',
    name: 'Aistė R.',
    rating: 5,
    text: 'Atėjau pirmą kartą, šiek tiek bijojau keisti meistrą, bet viskas labai gerai. Normaliai pakonsultavo, neperlenkė su trumpinimu – likau patenkinta.',
    date: '2026-02-21',
    approved: true,
  },
  {
    id: '4',
    name: 'Neila S.',
    rating: 5,
    text: 'Labai jauki atmosfera ir profesionalus aptarnavimas – nuo pat atvykimo jautiesi laukiamas. Darbas atliktas kruopščiai, plaukai atrodo puikiai.',
    date: '2026-02-16',
    approved: true,
  },
  {
    id: '5',
    name: 'Gabrielė P.',
    rating: 5,
    text: 'Pirmą kartą išėjau iš kirpyklos tikrai patenkinta savo kirpimu. Meistrė įsiklausė ko noriu, paaiškino kas labiausiai tiks veido formai ir nepagailėjo laiko. Plaukai puikiai krenta net ir po savaitės.',
    date: '2026-02-09',
    approved: true,
  },
  {
    id: '6',
    name: 'Justina M.',
    rating: 5,
    text: 'Atėjau dažytis ir kirptis prieš svarbų renginį – rezultatas viršijo lūkesčius. Spalva tiksliai tokia, kokios norėjau, o aptarnavimas tikrai jaukus. Rekomenduoju visoms merginoms!',
    date: '2026-02-04',
    approved: true,
  },
];

function initReviews(): void {
  if (!localStorage.getItem(STORAGE_KEY)) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultReviews));
  }
}

export function getApprovedReviews(): Review[] {
  initReviews();
  const all = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]') as Review[];
  return all.filter((r) => r.approved);
}

export function getAllReviews(): Review[] {
  initReviews();
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]') as Review[];
}

export function submitReview(data: { name: string; rating: number; text: string }): void {
  initReviews();
  const all = getAllReviews();
  const newReview: Review = {
    id: Date.now().toString(),
    name: data.name,
    rating: data.rating,
    text: data.text,
    date: new Date().toISOString().split('T')[0],
    approved: false,
  };
  all.push(newReview);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
}

export function approveReview(id: string): void {
  const all = getAllReviews();
  const updated = all.map((r) => (r.id === id ? { ...r, approved: true } : r));
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
}

export function deleteReview(id: string): void {
  const all = getAllReviews();
  const updated = all.filter((r) => r.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
}

export function isAdminLoggedIn(): boolean {
  return localStorage.getItem(ADMIN_KEY) === 'true';
}

export function adminLogin(password: string): boolean {
  // Demo password - in production this would be server-side
  if (password === 'admin2026') {
    localStorage.setItem(ADMIN_KEY, 'true');
    return true;
  }
  return false;
}

export function adminLogout(): void {
  localStorage.removeItem(ADMIN_KEY);
}
