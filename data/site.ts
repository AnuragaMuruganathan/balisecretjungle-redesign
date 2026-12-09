export const WA = "https://wa.me/6285195564969";
export const EMAIL = "balisecretjungle@gmail.com";
export const INSTAGRAM = "https://www.instagram.com/balisecretjungle/";
export const MAPS = "https://maps.app.goo.gl/33z2riRC2mWmMPUz7";

export const waText = (msg: string) => `${WA}?text=${encodeURIComponent(msg)}`;

const idrFmt = new Intl.NumberFormat("en-US", { style: "currency", currency: "IDR", maximumFractionDigits: 0 });
export const idr = (n: number) => idrFmt.format(n);

const dateFmt = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
// Article dates come from the original site as "October 10, 2026".
export const shortDate = (s: string) => dateFmt.format(new Date(`${s} 00:00 UTC`));

export const nav = [
  { id: "story", label: "Story" },
  { id: "experience", label: "Experience" },
  { id: "space", label: "The space" },
  { id: "retreats", label: "Retreats" },
  { id: "guests", label: "Guests" },
  { id: "journal", label: "Journal" },
  { id: "visit", label: "Contact" },
] as const;

export const heroSlides = [
  { img: "hero-1", alt: "Aerial view of the cabins hidden in the coconut jungle" },
  { img: "hero-2", alt: "Natural stone pool surrounded by jungle" },
  { img: "hero-3", alt: "Wooden cabin among red ti plants and palms" },
  { img: "hero-4", alt: "Balinese cattle grazing in a palm-lined field" },
  { img: "hero-5", alt: "Rattan chair beside an open jungle window" },
];

export const experiences = [
  {
    title: "Slow living",
    text: "No crowded itinerary or agenda. Time moves differently here, and that is the point.",
    img: "m-dogs",
    alt: "Guests and hosts relaxing with the retreat dogs",
  },
  {
    title: "Digital detox",
    text: "Open windows instead of screens. The living jungle is the entertainment.",
    img: "space-2",
    alt: "Stone path leading into the palm jungle",
  },
  {
    title: "Village life",
    text: "Warung meals, local farmers, cultural guides. Real Bali, not tourist Bali.",
    img: "m-canang",
    alt: "Guests making canang flower offerings",
  },
  {
    title: "Wellness practice",
    text: "Yoga, meditation, forest walks. Healing that begins in the body and ends in the land.",
    img: "m-waterfall",
    alt: "Guest on a swing beneath a jungle waterfall",
  },
];

export const spaceImgs = [
  { img: "space-5", alt: "Pool and cabins framed by coconut palms" },
  { img: "space-1", alt: "Jungle cabin on a green lawn" },
  { img: "space-4", alt: "Garden path between two cabins and red ti plants" },
  { img: "space-3", alt: "Sun loungers beside the jungle pool" },
  { img: "space-7", alt: "Cabin bedroom with Balinese textile" },
];

export const programs = [
  {
    title: "Private jungle retreat",
    text: "A quiet private stay shaped by jungle views, simple rituals and unhurried time in nature.",
  },
  {
    title: "Wellness retreat",
    text: "Gentle movement, rest, nourishing food and deeper reconnection.",
  },
  {
    title: "Digital detox retreat",
    text: "Step away from screens and return to presence, sleep and stillness.",
  },
];

export const driftA = [
  { img: "m-painting", alt: "Guests painting during a creative workshop" },
  { img: "m-meal", alt: "Shared Balinese lunch with the team" },
  { img: "g-ellie", alt: "Fresh fruit and rice plate in the jungle" },
];
export const driftB = [
  { img: "m-beach", alt: "Guests and guides on a black-sand beach" },
  { img: "j-before", alt: "Guests talking in the open dining pavilion" },
  { img: "g-alyshia", alt: "Guest standing at a jungle waterfall" },
];

export const stays = [
  {
    id: "3",
    length: "3 days, 2 nights",
    title: "Authentic healing retreat in a secret jungle",
    full: "3 Day Authentic Healing Retreat in a Secret Jungle in Bali",
    price: 6688000,
    summary: "Slow down with Trisandya meditation, a traditional Balinese massage and a guided nature and village walk.",
    img: "stay-3",
    alt: "Guests resting on loungers by the jungle pool",
    inclusions: [
      "2 nights accommodation",
      "Round-trip airport transfer",
      "Daily breakfast, lunch & dinner + fresh coconut",
      "Trisandya meditation",
      "1 traditional Balinese massage",
      "Nature & village walk",
    ],
  },
  {
    id: "5",
    length: "5 days, 4 nights",
    title: "Jungle yoga, sound healing & creative retreat",
    full: "5 Day Jungle Yoga, Sound Healing & Creative Retreat in Bali",
    price: 15360000,
    summary: "Daily yoga, a deeply restorative sound healing session and sacred Melukat water purification.",
    img: "stay-5",
    alt: "Guest painting with a local artist",
    inclusions: [
      "4 nights accommodation",
      "Round-trip airport transfer",
      "Daily meals + fresh coconut",
      "4 yoga sessions",
      "2 Trisandya meditations",
      "2 traditional Balinese massages",
      "Nature walk & Melukat water purification",
      "Canang, tie-dye & sound healing",
    ],
  },
  {
    id: "8",
    length: "8 days, 7 nights",
    title: "Jungle temple, sound healing & art retreat",
    full: "8 Day Jungle Temple, Sound Healing & Art Retreat in Bali",
    price: 25680000,
    summary: "Hidden in the jungle of Tabanan, for those seeking more than relaxation.",
    img: "stay-8",
    alt: "Cabins rising out of the jungle canopy",
    inclusions: [
      "7 nights accommodation",
      "Round-trip airport transfer",
      "Daily meals + fresh coconut",
      "6 yoga sessions",
      "3 Trisandya meditations",
      "3 traditional Balinese massages",
      "Melukat, canang, painting & tie-dye",
      "2 sound healing sessions",
      "Batukaru Temple & Jatiluwih tour",
    ],
  },
];

export const guests = [
  {
    name: "Rachael",
    img: "g-rachael",
    alt: "Rachael with her guide at a jungle temple",
    quote:
      "It exceeded every expectation; a perfect balance of nature immersion, local culture, and genuine rest. The team were attentive, warm, and welcoming in a way that genuinely felt like family.",
  },
  {
    name: "Nathania",
    img: "g-nathania",
    alt: "Nathania with friends and hosts in the pavilion",
    quote:
      "Such an incredible and transformative retreat experience. The perfect mix of rest and relaxation joined with exciting adventures around the villages.",
  },
  {
    name: "Ellie",
    img: "g-ellie",
    alt: "Breakfast plate served in the jungle",
    quote:
      "Got the relaxing and the yoga. The little dogs, the nature and the team were all great. Calmer, more grounded and relaxed. I'll come again for sure.",
  },
  {
    name: "Alyshia",
    img: "g-alyshia",
    alt: "Alyshia beneath a jungle waterfall",
    quote:
      "I felt so much lighter and so refreshed from time surrounded by nothing but the sounds of nature. My heart felt full from the conversations with my hosts and guides.",
  },
];

export const journalCards: Record<string, { img: string; alt: string; excerpt: string }> = {
  "bali-in-december-rainy-season": {
    img: "j-december",
    alt: "Guest watching the rain from a jungle cabin",
    excerpt: "The quieter side of Tabanan, and why a Bali holiday doesn't need perfect weather.",
  },
  "best-places-to-travel-in-december-bali": {
    img: "j-poster",
    alt: "Disappear for a while: Bali Secret Jungle retreat poster",
    excerpt: "A quieter December in Bali: jungle, wellness, local culture and nature.",
  },
  "before-you-book-what-staying-at-bali-secret-jungle-is-really-like": {
    img: "j-before",
    alt: "Guests in the open dining pavilion",
    excerpt: "Not a normal luxury resort, and that is exactly what makes it different.",
  },
  "private-jungle-retreat-bali": {
    img: "j-private",
    alt: "Guide standing in the pool below a jungle waterfall",
    excerpt: "Bali can be busy. It doesn't have to be. A slower, more personal way in.",
  },
  "what-is-bali-secret-jungle": {
    img: "j-what",
    alt: "Aerial view of a cabin in the coconut jungle",
    excerpt: "A sustainable jungle retreat where nature, culture and wellness meet.",
  },
};
