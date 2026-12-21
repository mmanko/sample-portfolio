// All sample content lives here. In the real site this comes from the CMS (Sanity).
// Photos are Lorem Picsum placeholders, referenced by their picsum id.

const SITE = {
  name: "SB Films",
  tagline: "Wedding photography & films",
  whatsapp: "919000000000", // placeholder
  phone: "+91 90000 00000", // placeholder
  email: "hello@example.com", // placeholder
  city: "Chandigarh",
  instagram: "https://www.instagram.com/sb_films_official/",
  instagramHandle: "@sb_films_official",
  facebook: "", // not shared yet
  youtube: "", // not shared yet
  maps: "", // not shared yet
};

const pic = (id, w, h) => `https://picsum.photos/id/${id}/${w}/${h}`;

const HERO_SLIDES = [
  { id: 110, kicker: "Pre-wedding · Punjab", title: "Where the light<br><em>falls softly</em>" },
  { id: 129, kicker: "Pre-wedding · Shimla", title: "Two people,<br><em>one quiet story</em>" },
  { id: 195, kicker: "Sangeet · Jaipur", title: "Nights that<br><em>glow forever</em>" },
  { id: 177, kicker: "Destination · Manali", title: "Love that goes<br><em>the distance</em>" },
];

const CATEGORIES = [
  { slug: "weddings", name: "Weddings", cover: 106, blurb: "Pheras, vidaai and everything in between." },
  { slug: "prewedding", name: "Pre-wedding", cover: 112, blurb: "Golden fields, old towns and mountain air." },
  { slug: "haldi-mehendi", name: "Haldi & Mehendi", cover: 82, blurb: "Colour, laughter and turmeric hands." },
  { slug: "maternity", name: "Maternity", cover: 173, blurb: "Soft light for the wait of a lifetime." },
  { slug: "events", name: "Events & Parties", cover: 195, blurb: "Sangeets, receptions and late nights." },
  { slug: "song-shoots", name: "Song Shoots", cover: 158, blurb: "Music videos for Punjabi and indie artists." },
  { slug: "film-shoots", name: "Film Shoots", cover: 184, blurb: "Short films, ads and brand stories." },
];

const ALBUMS = [
  { slug: "aanya-rohan", title: "Aanya & Rohan", cat: "weddings", place: "Udaipur", date: "Feb 2026", cover: 152,
    story: "A lakeside wedding with marigold mandaps and a vidaai that left nobody dry-eyed. We followed the two of them across three days and four ceremonies.",
    photos: [152, 21, 106, 42, 195, 158, 104, 163, 136, 116] },
  { slug: "meera-kabir", title: "Meera & Kabir", cat: "prewedding", place: "Shimla", date: "Nov 2025", cover: 129,
    story: "Cold mornings, shared shawls and long walks on the Mall Road. A pre-wedding shoot that felt more like a holiday.",
    photos: [129, 177, 191, 198, 128, 11, 15, 17, 29] },
  { slug: "simran-arjun", title: "Simran & Arjun", cat: "prewedding", place: "Punjab", date: "Mar 2026", cover: 112,
    story: "Wheat fields at golden hour and a vintage tractor borrowed from Arjun's grandfather.",
    photos: [112, 110, 85, 103, 165, 33, 62, 176, 199] },
  { slug: "kapoor-haldi", title: "The Kapoor Haldi", cat: "haldi-mehendi", place: "Amritsar", date: "Dec 2025", cover: 82,
    story: "Buckets of turmeric, a dhol that never stopped and cousins who refused to stay clean.",
    photos: [82, 25, 152, 106, 167, 104, 102, 75] },
  { slug: "waiting-for-ivy", title: "Waiting for Ivy", cat: "maternity", place: "Kasauli", date: "Aug 2025", cover: 173,
    story: "A quiet evening shoot in the pines, a few weeks before Ivy arrived.",
    photos: [173, 109, 25, 82, 170, 190, 54, 124] },
  { slug: "ishita-karan", title: "Ishita & Karan", cat: "weddings", place: "Jaipur", date: "Jan 2026", cover: 195,
    story: "A palace courtyard, fairy lights for miles and a baraat that arrived on vintage cars.",
    photos: [195, 142, 193, 111, 21, 158, 164, 42, 155] },
  { slug: "sangeet-night", title: "Sangeet Night", cat: "events", place: "Chandigarh", date: "Oct 2025", cover: 158,
    story: "Choreographed chaos, surprise performances and an aunty who stole the show.",
    photos: [158, 195, 42, 163, 104, 102, 116, 184] },
  { slug: "dil-da-raah", title: "Dil Da Raah", cat: "song-shoots", place: "Chandigarh", date: "Sep 2025", cover: 158,
    story: "A Punjabi single shot over two nights: a stage, a crowd of 200 and a lot of fog machine.",
    photos: [158, 195, 163, 184, 42, 117, 149, 171] },
  { slug: "last-light", title: "Last Light", cat: "film-shoots", place: "Kasauli", date: "Jul 2025", cover: 184,
    story: "A 12-minute short film about two strangers on the last bus up the hill. Shot in three days with a crew of six.",
    photos: [184, 190, 177, 135, 191, 121, 166, 79] },
  { slug: "rhea-dev", title: "Rhea & Dev", cat: "weddings", place: "Goa", date: "Apr 2026", cover: 164,
    story: "A beach wedding that moved indoors for the rain, and was better for it.",
    photos: [164, 124, 13, 16, 199, 37, 146, 156, 21] },
];

const FILMS = [
  { title: "Aanya & Rohan", kind: "Wedding film", place: "Udaipur", poster: 152, length: "6:12", views: "48K" },
  { title: "Meera & Kabir", kind: "Pre-wedding reel", place: "Shimla", poster: 129, length: "1:02", views: "112K" },
  { title: "Ishita & Karan", kind: "Teaser", place: "Jaipur", poster: 142, length: "0:58", views: "86K" },
  { title: "Simran & Arjun", kind: "Pre-wedding reel", place: "Punjab", poster: 112, length: "0:45", views: "64K" },
  { title: "Sangeet Night", kind: "Event highlights", place: "Chandigarh", poster: 158, length: "2:30", views: "21K" },
  { title: "Rhea & Dev", kind: "Wedding film", place: "Goa", poster: 164, length: "7:40", views: "39K" },
  { title: "Dil Da Raah", kind: "Song shoot", place: "Chandigarh", poster: 158, length: "3:48", views: "240K" },
  { title: "Last Light", kind: "Short film", place: "Kasauli", poster: 184, length: "12:05", views: "18K" },
];

const TESTIMONIALS = [
  { quote: "They made us forget there was a camera. The film made both our families cry, in the best way.", who: "Aanya & Rohan", place: "Udaipur" },
  { quote: "Calm, organised and so much fun. Our photos arrived a week earlier than promised.", who: "Ishita & Karan", place: "Jaipur" },
  { quote: "Our pre-wedding in the hills felt like a holiday, and every frame looks like a painting.", who: "Meera & Kabir", place: "Shimla" },
  { quote: "They caught my grandmother dancing at the sangeet. That one photo is worth everything.", who: "Neha Kapoor", place: "Amritsar" },
];

const INSTA_GRID = [106, 129, 82, 173, 195, 112];

// SVG icons used across pages
const ICONS = {
  instagram: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
  facebook: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.8c0-.9.3-1.5 1.6-1.5h1.7V4.4c-.3 0-1.3-.1-2.5-.1-2.4 0-4.1 1.5-4.1 4.2v2.3H7.5V14h2.7v8h3.3Z"/></svg>',
  youtube: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10 9.2v5.6l4.8-2.8Z" fill="currentColor" stroke="none"/></svg>',
  whatsapp: '<svg width="20" height="20" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3Zm0 23.7c-2 0-4-.6-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.7 10.7 0 1 1 16 26.7Zm5.9-8c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2l-1 1.2c-.2.2-.4.2-.7 0-.3-.1-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.7l.5-.6.3-.5v-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.1 1.3 3.3c.2.2 2.3 3.5 5.5 4.9 2.7 1.1 3.2.9 3.8.8.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4Z"/></svg>',
  maps: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 22s7-7.6 7-12.5a7 7 0 0 0-14 0C5 14.4 12 22 12 22Z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
  email: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/></svg>',
  sun: '<svg class="sun" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  moon: '<svg class="moon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>',
  arrow: '<svg width="20" height="20" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  play: '<svg width="20" height="20" viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5Z"/></svg>',
};
