export type ImageAsset = {
  src: string;
  alt: string;
  width: number;
  height: number;
  isPlaceholder: boolean;
  placeholderLabel?: string;
  creator?: string;
  sourceUrl?: string;
  licenseName?: string;
};

export type Programme = { title: string; slug: string; summary: string; format: string; icon: string };
export type Branch = { name: string; slug: string };

const fallbackSiteUrl = 'https://knightwarriors.lk';

function resolveSiteConfig() {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) {
    try {
      const parsed = new URL(configured);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
        return {
          siteUrl: parsed.origin,
          isConfigured: true,
          isHttps: parsed.protocol === 'https:',
        };
      }
    } catch {
      if (process.env.NODE_ENV === 'production') {
        console.warn(
          `[config] Invalid NEXT_PUBLIC_SITE_URL "${configured}". Falling back safely and disabling indexing.`
        );
      }
    }
  }

  // On Vercel Preview deployments where NEXT_PUBLIC_SITE_URL is unset, derive the Preview origin
  // from Vercel system env vars so canonical/OG tags do not leak the unconfirmed fallback domain.
  if (process.env.VERCEL_ENV === 'preview') {
    const previewHost = process.env.VERCEL_BRANCH_URL?.trim() || process.env.VERCEL_URL?.trim();
    if (previewHost) {
      try {
        const parsed = new URL(previewHost.startsWith('http') ? previewHost : `https://${previewHost}`);
        if (parsed.protocol === 'https:') {
          return { siteUrl: parsed.origin, isConfigured: false, isHttps: true };
        }
      } catch {
        // Fall back safely if system env var is malformed
      }
    }
  }

  return { siteUrl: fallbackSiteUrl, isConfigured: false, isHttps: false };
}

const siteConfig = resolveSiteConfig();

export const siteUrl = siteConfig.siteUrl;
export const isSiteUrlConfigured = siteConfig.isConfigured;
// Fail-safe indexing guard: indexing is allowed ONLY when ALLOW_INDEXING is strictly "true",
// VERCEL_ENV is NOT "preview", AND NEXT_PUBLIC_SITE_URL is explicitly configured as an HTTPS origin.
export const allowIndexing =
  process.env.ALLOW_INDEXING === 'true' &&
  process.env.VERCEL_ENV !== 'preview' &&
  siteConfig.isConfigured &&
  siteConfig.isHttps;

export const academy = {
  name: 'Knight Warriors Chess Academy',
  established: 2015,
  tagline: 'A Living Reflection of Excellence in the Game of the Wise.',
  primaryArea: 'Puttalam District',
  mainLocation: 'Nattandiya',
  trainingModes: ['Physical', 'Online'],
  languages: ['Sinhala', 'English'],
  phones: ['+94 77 649 6570', '+94 77 880 6029'],
  whatsapp: ['94776496570', '94778806029'],
  email: 'chess.knightwarriors@gmail.com',
};

export const images: Record<string, ImageAsset> = {
  students: {
    src: '/images/placeholders/stock-students-coaching.webp',
    alt: 'Children concentrating over a chess board during a coaching session',
    width: 1600,
    height: 1068,
    isPlaceholder: true,
    placeholderLabel: 'STOCK PHOTO — REPLACE',
    creator: 'Anastasia Shuraeva',
    sourceUrl: 'https://www.pexels.com/photo/a-boy-and-a-girl-playing-chess-8466017/',
    licenseName: 'Pexels License',
  },
  classroom: {
    src: '/images/placeholders/stock-classroom-learning.webp',
    alt: 'Young learners gathered around a chess lesson',
    width: 1600,
    height: 1068,
    isPlaceholder: true,
    placeholderLabel: 'STOCK PHOTO — REPLACE',
    creator: 'Anastasia Shuraeva',
    sourceUrl: 'https://www.pexels.com/photo/kids-on-chess-lesson-8465433/',
    licenseName: 'Pexels License',
  },
  tournament: {
    src: '/images/placeholders/stock-tournament-action.webp',
    alt: 'Children playing chess in a tournament setting',
    width: 1600,
    height: 1066,
    isPlaceholder: true,
    placeholderLabel: 'STOCK PHOTO — REPLACE',
    creator: 'Ruslan Alekso',
    sourceUrl: 'https://www.pexels.com/photo/children-playing-chess-in-a-tournament-setting-28397727/',
    licenseName: 'Pexels License',
  },
  overview: {
    src: '/images/placeholders/stock-tournament-overview.webp',
    alt: 'Overhead view of children competing at chess boards',
    width: 900,
    height: 1200,
    isPlaceholder: true,
    placeholderLabel: 'STOCK PHOTO — REPLACE',
    creator: 'ÀniL',
    sourceUrl: 'https://www.pexels.com/photo/overhead-view-of-kids-competing-at-chess-tournament-29595922/',
    licenseName: 'Pexels License',
  },
  greyPieces: {
    src: '/images/placeholders/stock-chess-pieces-grey-unavailable.svg',
    alt: 'Neutral chess detail placeholder; the manifest image was unavailable to download',
    width: 1200,
    height: 800,
    isPlaceholder: true,
    placeholderLabel: 'STOCK PHOTO — REPLACE · DOWNLOAD FAILED',
    creator: 'Anastassia Anufrieva',
    sourceUrl: 'https://unsplash.com/photos/a-close-up-of-a-set-of-chess-pieces-EHzVStpohCg',
    licenseName: 'Unsplash License',
  },
  darkPieces: {
    src: '/images/placeholders/stock-chess-pieces-dark-unavailable.svg',
    alt: 'Neutral chess detail placeholder; the manifest image was unavailable to download',
    width: 1200,
    height: 800,
    isPlaceholder: true,
    placeholderLabel: 'STOCK PHOTO — REPLACE · DOWNLOAD FAILED',
    creator: 'Raúl Gómez',
    sourceUrl: 'https://unsplash.com/photos/a-close-up-of-a-chess-board-with-a-person-in-the-background-Qiy1jeG9m-o',
    licenseName: 'Unsplash License',
  },
};

export const programmes: Programme[] = [
  { title: 'Beginner Chess Programme', slug: 'beginner-chess-programme', summary: 'A proposed starting point for learning the board, pieces and first plans.', format: 'Physical or online · Contact for details', icon: '♟' },
  { title: 'Intermediate Chess Programme', slug: 'intermediate-chess-programme', summary: 'A proposed pathway for players ready to deepen calculation and positional thinking.', format: 'Physical or online · Contact for details', icon: '♞' },
  { title: 'Advanced Chess Programme', slug: 'advanced-chess-programme', summary: 'A proposed focused track for stronger players preparing for more demanding positions.', format: 'Physical or online · Contact for details', icon: '♛' },
  { title: 'Individual Coaching', slug: 'individual-coaching', summary: 'One-to-one coaching format for a more tailored chess learning journey.', format: 'Format and availability to confirm', icon: '♚' },
  { title: 'Online Chess Coaching', slug: 'online-chess-coaching', summary: 'Remote coaching option for learners who prefer to train online.', format: 'Online · Contact for details', icon: '↗' },
  { title: 'Tournament Practice / Preparation', slug: 'tournament-practice-preparation', summary: 'A proposed practice format for learners who want structured preparation.', format: 'Format and schedule to confirm', icon: '✦' },
];

export const coaches = [
  { name: 'Hasantha Abeywardhana', slug: 'hasantha-abeywardhana', role: 'Chess Coach', credentials: 'DI Fide, NSC - SLSCA', initials: 'HA', bio: 'Profile biography, experience and specialisms are awaiting academy confirmation.' },
  { name: 'Nipun Basnayaka', slug: 'nipun-basnayaka', role: 'Chess Coach', credentials: 'Level I CFSL, NSC - SLSCA', initials: 'NB', bio: 'Profile biography, experience and specialisms are awaiting academy confirmation.' },
];

export const branches: Branch[] = ['Nattandiya', 'Dankotuwa', 'Kirimatiyana', 'Botalegama', 'Mahawewa', 'Lunuwila', 'Negombo'].map((name) => ({ name, slug: name.toLowerCase() }));

export const sampleSchedule = [
  ['Monday, 4 January', 'Nattandiya', '4:00–6:00 PM'],
  ['Tuesday, 5 January', 'Dankotuwa', '4:00–6:00 PM'],
  ['Wednesday, 6 January', 'Kirimatiyana', '4:00–6:00 PM'],
  ['Thursday, 7 January', 'Botalegama', '4:00–6:00 PM'],
  ['Friday, 8 January', 'Mahawewa', '4:00–6:00 PM'],
  ['Saturday, 9 January', 'Lunuwila', '9:00–11:00 AM'],
  ['Sunday, 10 January', 'Negombo', '9:00–11:00 AM'],
];

export const sampleEvents = [
  { title: 'Junior Chess Championship', slug: 'junior-chess-championship', image: images.tournament, note: 'Date and venue to be announced.' },
  { title: 'Chess Training Workshop', slug: 'chess-training-workshop', image: images.classroom, note: 'Date and venue to be announced.' },
  { title: 'Online Practice Arena', slug: 'online-practice-arena', image: images.darkPieces, note: 'Date and platform to be announced.' },
];

export const albums = [
  { title: 'Achievements & Awards', slug: 'achievements-awards', category: 'Archive', image: images.tournament },
  { title: 'Events & Tournaments', slug: 'events-tournaments', category: 'Archive', image: images.overview },
  { title: 'Training Sessions', slug: 'training-sessions', category: 'Learning', image: images.students },
  { title: 'Coaches & Academy Team', slug: 'coaches-academy-team', category: 'Academy life', image: images.classroom },
  { title: 'Branches & Academy Life', slug: 'branches-academy-life', category: 'Academy life', image: images.students },
  { title: 'Chess Camps & Workshops', slug: 'chess-camps-workshops', category: 'Learning', image: images.classroom },
  { title: 'Online Training', slug: 'online-training', category: 'Learning', image: images.darkPieces },
  { title: 'Our Journey Since 2015', slug: 'our-journey-since-2015', category: 'Archive', image: images.greyPieces },
];

export const navItems = [
  ['About', '/about'],
  ['Programmes', '/programmes'],
  ['Coaches', '/coaches'],
  ['Branches', '/branches'],
  ['Events', '/events'],
  ['Gallery', '/gallery'],
] as const;

export function waLink(index = 0) {
  const number = academy.whatsapp[index] ?? academy.whatsapp[0];
  return `https://wa.me/${number}`;
}
