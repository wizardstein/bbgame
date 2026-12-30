import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { home } from "./page/home.js";
import { privacy } from "./page/privacy.js";

// The game's page is plain HTML, written once for both languages; the old browser
// game (React) lives at /clasic/.
const PAGES = {
  "/index.html": () => home("ro"),
  "/en/index.html": () => home("en"),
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
  plugins: [react(), pages],
  build: {
    rollupOptions: {
      input: [...Object.keys(PAGES), "/clasic/index.html"].map((p) => resolve(import.meta.dirname, `.${p}`)),
    },
  },
});
