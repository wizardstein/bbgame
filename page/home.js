import qrcode from "qrcode-generator";
import { esc, footer, languageLink, layout, outside } from "./parts.js";
import { IN_STORES, PATHS, SCHOOL, SITE, STORES } from "./site.js";
import { WORDS } from "./words.js";

/** A QR code as one SVG path, drawn at build time: nothing to load, nobody to ask. */
function qr(url) {
  const code = qrcode(0, "M");
  code.addData(url);
  code.make();
  const n = code.getModuleCount();
  let d = "";
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (code.isDark(y, x)) d += `M${x} ${y}h1v1h-1z`;
  return `<svg viewBox="-2 -2 ${n + 4} ${n + 4}" shape-rendering="crispEdges" aria-hidden="true"><path d="${d}" /></svg>`;
}

/** "Coming soon", or the real buttons once site.js knows both addresses. */
function stores(lang, w) {
  if (!IN_STORES) return `<p class="plate soon">${w.soon}</p>`;
  const button = ([name, url]) => `
          <a class="button" href="${esc(url)}">${w.stores[name]}</a>`;
  return `<div class="stores">${Object.entries(STORES).map(button).join("")}
          <p class="scan">${qr(SITE + PATHS.home[lang])}<span>${w.scan}</span></p>
        </div>`;
}

const step = (lang, picture) => (s) => `
          <li>
            <img src="/page/img/${picture[lang]}.webp" width="720" height="900" loading="lazy" decoding="async" alt="${esc(s.alt)}" />
            <div>
              <h3>${s.name}</h3>
              <p>${s.text}</p>
            </div>
          </li>`;

const PICTURES = [
  { ro: "arunci-ro", en: "arunci-en" },
  { ro: "zidesti", en: "zidesti" },
  { ro: "trofee-ro", en: "trofee-en" },
];

export function home(lang) {
  const w = WORDS[lang].home;
  const donate = `${SCHOOL}/${lang}?utm_source=joaca`;
  return layout({
    lang,
    kind: "home",
    title: w.title,
    description: IN_STORES ? w.what : `${w.what} ${w.soon}`,
    body: `    <header class="hero">
      <picture class="scene">
        <source media="(min-aspect-ratio: 1/1)" srcset="/page/img/sat-lat.webp" width="2400" height="1265" />
        <img src="/page/img/sat-900.webp" srcset="/page/img/sat-900.webp 900w, /page/img/sat-1500.webp 1500w" sizes="100vw" width="1500" height="1482" alt="${esc(w.scene)}" />
      </picture>
      <div class="top">
        <div class="brand">
          <img src="/page/img/beard_brothers.png" width="444" height="444" alt="Beard Brothers" />
          <p>${w.together} <img src="/page/img/rainbowapps.svg" width="1200" height="160" alt="RainbowApps" /></p>
        </div>
        ${languageLink(lang, "home")}
      </div>
      <h1 lang="ro"><span>Școala de</span> <span>Meserii</span></h1>
      <div class="pitch">
        <p class="what">${w.what}</p>
        ${stores(lang, w)}
      </div>
      <div class="film">
        <video src="/page/film/joc-${lang}.mp4" poster="/page/img/afis-${lang}.webp" width="600" height="1304" muted loop playsinline controls preload="none" aria-label="${esc(w.film)}"></video>
        <button type="button" hidden data-play="${esc(w.play)}" data-pause="${esc(w.pause)}"></button>
      </div>
    </header>

    <main>
      <section class="road" id="joc" aria-labelledby="joc-titlu">
        <h2 id="joc-titlu">${w.how}</h2>
        <ol>${w.steps.map((s, i) => step(lang, PICTURES[i])(s)).join("")}
        </ol>
      </section>

      <section class="real" id="scoala" aria-labelledby="scoala-titlu">
        <div>
          <h2 id="scoala-titlu">${w.real}</h2>
          <p>${w.realText}</p>
          <p>${w.realApart}</p>
          <a class="donate" ${outside(donate)}><img src="/page/img/gold_brick.svg" width="266" height="156" alt="" />${w.donate}</a>
        </div>
        <div class="count" hidden data-from="${SCHOOL}/api/public/stats" data-words="${esc(JSON.stringify([w.counter, w.wall]))}">
          <p class="sum"></p>
          <p class="key"></p>
        </div>
      </section>
    </main>

${footer(lang, "home")}`,
  });
}
