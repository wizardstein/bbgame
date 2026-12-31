import { PATHS, PUBLISHER, SITE } from "./site.js";
import { WORDS, otherLang } from "./words.js";

export const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

export const outside = (url) => `href="${esc(url)}" target="_blank" rel="noopener"`;

/** The whole document. `kind` is a key of PATHS. */
export function layout({ lang, kind, title, description, head = "", body }) {
  const w = WORDS[lang];
  const at = (l) => SITE + PATHS[kind][l];
  return `<!DOCTYPE html>
<html lang="${lang}">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
    <title>${esc(title)}</title>
    <meta name="description" content="${esc(description)}" />
    <meta name="theme-color" content="#69c1dd" />
    <link rel="canonical" href="${at(lang)}" />
    <link rel="alternate" hreflang="ro" href="${at("ro")}" />
    <link rel="alternate" hreflang="en" href="${at("en")}" />
    <link rel="alternate" hreflang="x-default" href="${at("ro")}" />
    <link rel="icon" type="image/png" sizes="48x48" href="/joc-48.png" />
    <link rel="apple-touch-icon" href="/joc-180.png" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="${esc(w.home.title)}" />
    <meta property="og:title" content="${esc(title)}" />
    <meta property="og:description" content="${esc(description)}" />
    <meta property="og:url" content="${at(lang)}" />
    <meta property="og:locale" content="${lang === "ro" ? "ro_RO" : "en_GB"}" />
    <meta property="og:image" content="${SITE}/joc.jpg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${esc(w.home.card)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="preload" as="font" type="font/woff2" href="/page/fonts/bungee.woff2" crossorigin />
    <link rel="preload" as="font" type="font/woff2" href="/page/fonts/nunito.woff2" crossorigin />
    <link rel="stylesheet" href="/page/page.css" />
    <script type="module" src="/page/page.js"></script>
${head}  </head>
  <body>
${body}
  </body>
</html>
`;
}

export function languageLink(lang, kind) {
  const other = otherLang(lang);
  return `<a class="plate lang" href="${PATHS[kind][other]}" lang="${other}" hreflang="${other}">${WORDS[lang].home.other}</a>`;
}

export function footer(lang, kind) {
  const f = WORDS[lang].foot;
  const others = Object.keys(PATHS).filter((other) => other !== kind);
  return `    <footer class="foot">
      <ul>
${others.map((other) => `        <li><a href="${PATHS[other][lang]}">${f[other]}</a></li>`).join("\n")}
        <li><a href="${PATHS[kind][otherLang(lang)]}" lang="${otherLang(lang)}" hreflang="${otherLang(lang)}">${WORDS[lang].home.other}</a></li>
      </ul>
      <p>${f.publisher} ${PUBLISHER}</p>
    </footer>`;
}

/** A page of words: privacy and support. `text` starts right after the title. */
export function textPage({ lang, kind, text }) {
  const w = WORDS[lang];
  return layout({
    lang,
    kind,
    title: `${w[kind].title} | ${w.home.title}`,
    description: w[kind].description,
    body: `    <header class="bar">
      <a class="plate" href="${PATHS.home[lang]}" lang="ro">${w.home.title}</a>
      ${languageLink(lang, kind)}
    </header>

    <main class="text">
      <h1>${w[kind].title}</h1>${text}
    </main>

${footer(lang, kind)}`,
  });
}
