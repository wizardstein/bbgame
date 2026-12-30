import { esc, footer, languageLink, layout, outside } from "./parts.js";
import { CONTACT_URL, PATHS, PUBLISHER, SCHOOL } from "./site.js";
import { WORDS } from "./words.js";

// Every sentence here was checked against the code of the game and of this page.
// When either starts or stops talking to somebody, this text changes with it.

const link = (url, text) => `<a ${outside(url)}>${esc(text)}</a>`;
const contact = link(CONTACT_URL, CONTACT_URL.replace("https://", ""));
const ANALYTICS = "https://vercel.com/docs/analytics/privacy-policy";

const TEXT = {
  ro: `
      <p class="lead">Jocul nu adună date despre tine. Pagina asta își numără vizitele, fără cookie-uri.</p>
      <p>Jocul Școala de Meserii și pagina joaca.beard-brothers.ro sunt publicate de ${PUBLISHER}</p>

      <section id="joc">
        <h2>Jocul de pe iPhone și iPad</h2>
        <p>Nu are cont, reclame, statistici de folosire sau urmărire.</p>
        <h3>Salvarea ta</h3>
        <p>Progresul, cărămizile, monedele, hainele și trofeele se scriu pe telefon sau pe tabletă și în iCloud-ul tău, ca să le găsești și pe celălalt dispozitiv. Lângă ele stau numerele tranzacțiilor Apple prin care ai luat monede și câte un cod pentru fiecare dispozitiv, ca nimic să nu se numere de două ori. Codul e calculat: identificatorul dispozitivului nu se scrie și nu se trimite. Noi nu putem vedea salvarea.</p>
        <h3>Game Center</h3>
        <p>E la alegerea ta. Dacă ești conectat, jocul trimite la Apple scorurile și realizările tale și arată clasamentele. Ultimele liste văzute rămân pe dispozitiv.</p>
        <h3>Monedele cumpărate</h3>
        <p>Plata o face Apple. Noi nu primim numele tău, cardul sau alte date de plată. Monedele susțin jocul și nu sunt o donație pentru școală.</p>
        <h3>Cărămizile donate</h3>
        <p>Jocul întreabă scoala.beard-brothers.ro câte cărămizi s-au donat și unde sunt ele în școală. Întrebarea nu spune nimic despre tine sau despre telefon. Ca la orice pagină de pe internet, serverul vede adresa IP de la care vine. Butonul de donat deschide site-ul școlii în Safari, iar adresa spune că vii din joc. Acolo e valabilă ${link(`${SCHOOL}/ro/legal/confidentialitate`, "politica de confidențialitate a site-ului școlii")}.</p>
        <h3>Ce trimiți altora</h3>
        <p>Când trimiți ceva din joc, alegi tu cui și prin ce aplicație.</p>
        <h3>Microfon, cameră, locație</h3>
        <p>Jocul nu le folosește.</p>
      </section>

      <section id="pagina">
        <h2>Pagina asta</h2>
        <p>Nu are cookie-uri, reclame sau conturi.</p>
        <h3>Găzduirea și numărarea vizitelor</h3>
        <p>Pagina stă la Vercel, care vede adresa IP a browserului, ca la orice pagină. Vizitele le numără Vercel Web Analytics: adresa paginii, ora, de unde ai venit, țara, regiunea și orașul, browserul, sistemul și tipul dispozitivului. Vizitatorii se deosebesc după un cod calculat din cerere, care se aruncă după 24 de ore. ${link(ANALYTICS, "Ce spune Vercel despre asta")}.</p>
        <h3>Numărul de cărămizi donate</h3>
        <p>Browserul tău îl cere direct de la scoala.beard-brothers.ro.</p>
        <h3>Varianta din browser</h3>
        <p>Recordul și sunetul oprit se țin minte în browserul tău. Vercel Web Analytics numără și ce se întâmplă în ea: turele începute și terminate, cu scorul lor, rangurile, panourile deschise și apăsările pe butoanele de donat, de distribuit și de RainbowApps.</p>
      </section>

      <section id="contact">
        <h2>Contact</h2>
        <p>Pentru orice întrebare, ne găsești la ${contact}.</p>
      </section>`,

  en: `
      <p class="lead">The game does not collect data about you. This page counts its visits, without cookies.</p>
      <p>The game Școala de Meserii and the page joaca.beard-brothers.ro are published by ${PUBLISHER}</p>

      <section id="joc">
        <h2>The iPhone and iPad game</h2>
        <p>It has no account, no ads, no usage statistics and no tracking.</p>
        <h3>Your saved game</h3>
        <p>Your progress, bricks, coins, outfits and trophies are written on your phone or tablet and in your own iCloud, so you find them on your other device too. Next to them are the numbers of the Apple transactions that gave you coins and one code for each device, so that nothing is counted twice. The code is calculated: the device's identifier is neither written down nor sent. We cannot see your saved game.</p>
        <h3>Game Center</h3>
        <p>It is up to you. If you are signed in, the game sends your scores and achievements to Apple and shows the leaderboards. The last lists you saw stay on the device.</p>
        <h3>Coins you buy</h3>
        <p>Apple takes the payment. We do not receive your name, your card or any other payment data. Coins support the game and are not a donation to the school.</p>
        <h3>Donated bricks</h3>
        <p>The game asks scoala.beard-brothers.ro how many bricks have been donated and where they are in the school. The question says nothing about you or your phone. As with any page on the internet, the server sees the IP address it comes from. The donate button opens the school's website in Safari, and the address says that you came from the game. There, ${link(`${SCHOOL}/en/legal/confidentialitate`, "the school website's privacy policy")} applies.</p>
        <h3>What you send to others</h3>
        <p>When you send something from the game, you choose who gets it and through which app.</p>
        <h3>Microphone, camera, location</h3>
        <p>The game does not use them.</p>
      </section>

      <section id="pagina">
        <h2>This page</h2>
        <p>It has no cookies, no ads and no accounts.</p>
        <h3>Hosting and counting visits</h3>
        <p>The page is hosted by Vercel, which sees your browser's IP address, as with any page. Visits are counted by Vercel Web Analytics: the page address, the time, where you came from, country, region and city, browser, system and type of device. Visitors are told apart by a code calculated from the request, which is discarded after 24 hours. ${link(ANALYTICS, "What Vercel says about it")}.</p>
        <h3>The number of donated bricks</h3>
        <p>Your browser asks scoala.beard-brothers.ro for it directly.</p>
        <h3>The browser version</h3>
        <p>Your record and the muted sound are remembered in your browser. Vercel Web Analytics also counts what happens in it: runs started and finished, with their score, ranks, billboards opened, and taps on the donate, share and RainbowApps buttons.</p>
      </section>

      <section id="contact">
        <h2>Contact</h2>
        <p>For any question, you can find us at ${contact}.</p>
      </section>`,
};

export function privacy(lang) {
  const w = WORDS[lang];
  return layout({
    lang,
    kind: "privacy",
    title: `${w.privacy.title} | ${w.home.title}`,
    description: w.privacy.description,
    body: `    <header class="bar">
      <a class="plate" href="${PATHS.home[lang]}" lang="ro">${w.home.title}</a>
      ${languageLink(lang, "privacy")}
    </header>

    <main class="text">
      <h1>${w.privacy.title}</h1>${TEXT[lang]}
      <p class="date">${w.privacy.date}</p>
    </main>

${footer(lang, "privacy")}`,
  });
}
