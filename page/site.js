// The few things that change from the outside. Everything else is in words.js.

// The game's address in each store. It opens in both on the same day, so the page says
// "coming soon" until both are filled in. Then it gets two equal buttons and, on
// computers, a QR code of the page itself, where each phone finds its own store.
export const STORES = {
  appStore: "", // https://apps.apple.com/app/id...
  googlePlay: "", // https://play.google.com/store/apps/details?id=...
};
export const IN_STORES = Object.values(STORES).every(Boolean);

// Where questions go, on the support and privacy pages. The address is the one the game
// writes to from "Trimite feedback" (game/ui/feedback.gd).
export const CONTACT_URL = "https://www.rainbowapps.org";
export const CONTACT_MAIL = "support@rainbowapps.org";

export const PUBLISHER = "RAINBOW ENGINEERING S.R.L.";
export const SITE = "https://joaca.beard-brothers.ro";
export const SCHOOL = "https://scoala.beard-brothers.ro";

// Same addresses in both languages, so the language switch always has a pair.
export const PATHS = {
  home: { ro: "/", en: "/en/" },
  support: { ro: "/suport/", en: "/en/support/" },
  privacy: { ro: "/confidentialitate/", en: "/en/privacy/" },
};
