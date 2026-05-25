// ============================================
// Wedding details — single source of truth.
// Edit anything here and it cascades site-wide.
// ============================================

export const couple = {
  groom: 'Hariharan',
  bride: 'Ashwathi',
  initials: 'H & A',
  // Tagline shown beneath the "Awaiting Your Noble Presence" title
  tagline: 'Because meeting two souls requires twice the fun — and you!',
};

// Optional image overrides. If a file is present at these paths the
// component swaps in the image; otherwise it falls back to the SVG.
// Drop your own files into /public/ to enable.
export const images = {
  envelopeFloral: '/envelope-floral.png',
  heroIllustration: '/hero-illustration.png',
  ganesh: '/ganesh.png',
};

// Wedding date / muhurtham
export const wedding = {
  isoDate: '2026-06-25T10:30:00+05:30',
  displayDate: '25 June 2026',
  displayDateLong: '25th June 2026',
  displayDay: 'Thursday',
  muhurthamLabel: '10:30 AM — 11:30 AM',
  muhurthamTamil: 'திருமண முகூர்த்தம் · 10:30 AM – 11:30 AM',
};

// Venue
export const venue = {
  name: 'Thiru Ilanji Kumarar Kovil',
  shortName: 'Courtallam',
  address: 'Thiru Ilanji, Tenkasi District, Tamil Nadu',
  mapUrl: 'https://maps.app.goo.gl/czkgxDaz51E9ESXK9?g_st=ac',
  embedQuery: 'Thiru Ilanji Kumarar Kovil, Tenkasi, Tamil Nadu',
};

// Parents shown on the hero (under each name) and the family card
export const parents = {
  groom: {
    father: 'Mr. [Groom’s Father]',
    mother: 'Mrs. [Groom’s Mother]',
  },
  bride: {
    father: 'Mr. [Bride’s Father]',
    mother: 'Mrs. [Bride’s Mother]',
  },
};

// Sanskrit invocation shown at top of hero
export const invocation = '|| Shree Ganeshaya Namah ||';

// Invitation paragraph above the names
export const invitation =
  'We cordially invite you to witness the beginning of our forever and celebrate the wedding ceremony of';

// Family-card eyebrow + parents list (sage box near venue)
export const familyCard = {
  eyebrow: 'AWAITING YOUR GRACIOUS PRESENCE',
  parentsList: [
    'Mr. [Groom’s Father] & Mrs. [Groom’s Mother]',
    'Mr. [Bride’s Father] & Mrs. [Bride’s Mother]',
  ],
};

// Schedule — each card has a painted bg + a transparent couple illustration
// overlaid in a 2-col grid (couple on one side, text on the other).
export const schedule = [
  {
    title: 'Nichayathartham',
    subtitle: 'A traditional exchange of vows between families',
    date: 'TUE · 23 June 2026',
    time: '6:00 PM onwards',
    venue: 'Family residence, Courtallam',
    bg: '/cards/bg-sangeet.jpg',
    couple: '/cards/couple-sangeet.png',
  },
  {
    title: 'Mehendi',
    subtitle: 'A joyful morning of mehendi, blessings and laughter',
    date: 'WED · 24 June 2026',
    time: '11:00 AM onwards',
    venue: 'Family residence, Courtallam',
    bg: '/cards/bg-haldi.jpg',
    couple: '/cards/couple-haldi.png',
  },
  {
    title: 'Sangeet',
    subtitle: 'A spirited night of song, dance and laughter',
    date: 'WED · 24 June 2026',
    time: '7:30 PM onwards',
    venue: 'Banquet hall, Courtallam',
    bg: '/cards/bg-varmala.jpg',
    couple: '/cards/couple-varmala.png',
  },
  {
    title: 'Muhurtham',
    subtitle: 'The sacred seven vows under the floral mandap',
    date: 'THU · 25 June 2026',
    time: '10:30 AM — 11:30 AM',
    venue: 'Thiru Ilanji Kumarar Kovil',
    bg: '/cards/bg-sapthapadi.jpg',
    couple: '/cards/couple-sapthapadi.png',
  },
  {
    title: 'Reception',
    subtitle: 'A joyous evening of blessings and feast',
    date: 'THU · 25 June 2026',
    time: '7:00 PM onwards',
    venue: 'Reception hall, Courtallam',
    bg: '/cards/bg-gavdev.jpg',
    couple: '/cards/couple-gavdev.png',
  },
];

export const hashTag = '#HARIASHWA';

// RSVP backend: paste a Formspree / Getform / your-own endpoint URL
// here and the form will POST to it on submit. Leave empty for the
// demo behaviour (delayed success screen, nothing sent).
export const rsvpEndpoint = '';
