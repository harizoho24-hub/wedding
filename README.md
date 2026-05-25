# Hariharan & Ashwathi — Wedding Invitation

A React + Vite wedding invitation site. Tap-to-open envelope, painted hero,
scratch-to-reveal SAVE THE DATE, live countdown, schedule cards, family
card, venue map, RSVP form, brown footer. Page-wide drifting petals,
flying butterfly, and background music after the envelope opens.

---

## Run it locally

Prerequisites: **Node 18+** (Node 20 recommended) and **npm**.

```bash
# from the project root
npm install        # one-time, installs React + Vite
npm run dev        # starts the dev server at http://localhost:5173
```

Open the URL it prints (Vite picks the next free port if 5173 is busy —
usually 5174). The page hot-reloads on every save.

Other commands:

```bash
npm run build      # production build into /dist
npm run preview    # serve the /dist build locally to sanity-check it
```

---

## What to edit when

Almost everything you'll want to change lives in **one file**:

### `src/data/wedding.js`  — single source of truth

```js
export const couple = {
  groom: 'Hariharan',
  bride: 'Ashwathi',
  initials: 'H & A',                    // shown on the envelope seal
  tagline: 'Because meeting two souls …', // line under "Awaiting Your Noble Presence"
};

export const wedding = {
  isoDate: '2026-06-25T10:30:00+05:30', // drives the countdown
  displayDate: '25 June 2026',
  displayDateLong: '25th June 2026',    // shown on SAVE THE DATE + closing footer
  displayDay: 'Thursday',
  muhurthamLabel: '10:30 AM — 11:30 AM',
  muhurthamTamil: 'திருமண முகூர்த்தம் · 10:30 AM – 11:30 AM',
};

export const venue = {
  name: 'Thiru Ilanji Kumarar Kovil',
  address: 'Minnagar, Courtallam, Tamil Nadu 627805',
  mapUrl: 'https://maps.app.goo.gl/…',  // opens when "Get Directions" is tapped
  embedQuery: 'Thiru Ilanji Kumarar Kovil, Minnagar, Courtallam',
};

export const parents = {
  groom: { father: 'Mr. …', mother: 'Mrs. …' },
  bride: { father: 'Mr. …', mother: 'Mrs. …' },
};

export const invocation = '|| Shree Ganeshaya Namah ||';
export const invitation = 'We warmly invite you …';
export const hashTag    = '#HARIASHWA';

export const familyCard = {
  eyebrow: 'AWAITING YOUR GRACIOUS PRESENCE',
  parentsList: ['Mr. …', 'Mrs. …'],     // shown inside the sage family card
};

export const schedule = [               // 5 ceremony cards, in display order
  {
    title:    'Nichayathartham',
    subtitle: 'A traditional exchange of vows between families',
    date:     'TUE · 23 June 2026',
    time:     '6:00 PM onwards',
    venue:    'Family residence, Courtallam',
    bg:       '/cards/bg-sangeet.jpg',     // painted scene background
    couple:   '/cards/couple-sangeet.png', // transparent couple PNG overlay
  },
  // … add / remove / reorder as needed
];

export const rsvpEndpoint = '';         // see "Connecting the RSVP form" below
```

Edit those fields, save, and the page hot-reloads with your changes.

### Other tweakables

| What | File | Notes |
|---|---|---|
| Site title / meta description | `index.html` | Browser tab + share previews |
| Theme colours (rose, gold, sage, cream) | `src/styles/global.css` | HSL channels in `:root` |
| Hero painted background image | `src/data/wedding.js` (`images.heroIllustration`) | Path under `/public/` |
| Envelope artwork | `src/data/wedding.js` (`images.envelopeFloral`) | Path under `/public/` |
| Ganesha icon | `src/data/wedding.js` (`images.ganesh`) | Path under `/public/` |
| Background music | `/public/background.mp3` | Replace this file to change the track. The toggle is in `src/components/MusicToggle.jsx`. |

---

## Assets

Drop image files into `/public/` and reference them by absolute path
(e.g. `/cards/bg-haldi.jpg`). Vite serves everything under `/public/`
at the root.

```
public/
├── envelope-floral.png        # envelope face artwork
├── ganesh.png                 # ganesh icon (top of hero)
├── hero-illustration.png      # painted botanical hero background
├── background.mp3             # background music (autoplays after envelope tap)
└── cards/
    ├── bg-sangeet.jpg         # painted background per ceremony
    ├── bg-haldi.jpg
    ├── bg-gavdev.jpg
    ├── bg-sapthapadi.jpg
    ├── bg-varmala.jpg
    ├── couple-sangeet.png     # transparent couple illustration per ceremony
    ├── couple-haldi.png
    ├── couple-gavdev.png
    ├── couple-sapthapadi.png
    └── couple-varmala.png
```

To swap any image: replace the file under `/public/` with one of the same
name. To use a different name: update `src/data/wedding.js` to point at it.

---

## Connecting the RSVP form

By default, submissions just show a "Thank You" screen and don't go
anywhere. To collect responses:

1. Sign up at [Formspree](https://formspree.io) (free for 50 / month) or
   any similar form endpoint service.
2. Create a form and copy the endpoint URL.
3. Paste it into `src/data/wedding.js`:

   ```js
   export const rsvpEndpoint = 'https://formspree.io/f/yourid';
   ```

The form posts JSON with `{ name, phone, email, attending, guests,
dietary, blessings }`.

---

## Project structure

```
src/
├── App.jsx                     # routes envelope → main page; mounts global animations
├── main.jsx                    # React entry
├── data/wedding.js             # ←— EDIT HERE for content
├── styles/global.css           # design tokens, section helpers, animation keyframes
├── hooks/useReveal.js          # IntersectionObserver fade-up helper
└── components/
    ├── EnvelopeIntro.jsx       # tap-to-open envelope screen
    ├── Hero.jsx                # full-bleed botanical bg + names
    ├── SaveTheDate.jsx         # scratch card + countdown (countdown hidden until scratch)
    ├── Schedule.jsx            # 5 ceremony cards (bg + couple PNG, alternating sides)
    ├── Tagline.jsx             # "Awaiting Your Noble Presence"
    ├── Families.jsx            # "WITH LOVE / The Families" card
    ├── Venue.jsx               # map + Get Directions button
    ├── RSVP.jsx                # the form
    ├── Closing.jsx             # brown footer
    ├── Petals.jsx              # page-wide drifting flower emojis
    ├── Butterfly.jsx           # page-wide flying butterfly
    ├── MusicToggle.jsx         # autoplay + bottom-right mute button
    ├── SectionDivider.jsx      # line + ❀ + line divider
    ├── SectionDecor.jsx        # 4-corner emoji decoration per section
    └── Ganesha.jsx             # ganesh icon (image or SVG fallback)
```

---

## Notes

- The site is fully client-side — there's no backend. Anything you commit
  is visible in the bundled JS, so don't put secrets in `wedding.js`.
- Background music autoplay relies on the envelope-tap counting as the
  user gesture that unlocks audio in modern browsers. If a guest revisits
  the page after audio was previously muted, the toggle in the bottom-right
  starts it manually.
- Mobile-first; layouts collapse to one column under 640px.
