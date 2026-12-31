import { resolve } from "node:path";
import { defineConfig } from "vite";
import { home } from "./page/home.js";
import { privacy } from "./page/privacy.js";
import { support } from "./page/support.js";

// The pages are plain HTML, written once for both languages.
const PAGES = {
  "/index.html": () => home("ro"),
  "/en/index.html": () => home("en"),
  "/suport/index.html": () => support("ro"),
  "/en/support/index.html": () => support("en"),
  "/confidentialitate/index.html": () => privacy("ro"),
  "/en/privacy/index.html": () => privacy("en"),
};

const pages = {
  name: "pages",
  transformIndexHtml: {
    order: "pre",
    handler: (html, { path }) => PAGES[path]?.() ?? html,
  },
};

export default defineConfig({
  appType: "mpa",
  plugins: [pages],
  build: {
    rollupOptions: {
      input: Object.keys(PAGES).map((p) => resolve(import.meta.dirname, `.${p}`)),
    },
  },
});
