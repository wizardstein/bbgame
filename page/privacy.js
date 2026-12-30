import { esc, footer, languageLink, layout, outside } from "./parts.js";
import { CONTACT_URL, PATHS, PUBLISHER, SCHOOL } from "./site.js";
import { WORDS } from "./words.js";

// Every sentence here was checked against the code of the game and of this page.
// When either starts or stops talking to somebody, this text changes with it.
// What is true only of the iPhone and iPad game stands under its own headings
// (section "ios", and one in "pastrare"), so that Android's can stand beside them.

const link = (url, text) => `<a ${outside(url)}>${esc(text)}</a>`;
const contact = link(CONTACT_URL, CONTACT_URL.replace("https://", ""));
const ANALYTICS = "https://vercel.com/docs/analytics/privacy-policy";
const gameCenter = (lang) => `https://www.apple.com/legal/privacy/data/${lang}/game-center/`;
const AUTHORITY = "https://www.dataprotection.ro";

const TEXT = {
  ro: `
      <p class="lead">Jocul nu adună date despre tine. Pagina asta își numără vizitele, fără cookie-uri.</p>
      <p>Jocul Școala de Meserii și pagina joaca.beard-brothers.ro sunt publicate de ${PUBLISHER}</p>

      <section id="ios">
        <h2>Jocul de pe iPhone și iPad</h2>
        <p>Fără cont, fără reclame, fără statistici de folosire, fără urmărire.</p>
        <h3>Salvarea ta</h3>
        <p>Progresul, cărămizile, monedele, hainele și trofeele se scriu pe telefon sau pe tabletă și în iCloud-ul tău, ca să le găsești și pe celălalt dispozitiv. Lângă ele stau numerele tranzacțiilor Apple prin care ai luat monede și câte un cod pentru fiecare dispozitiv, ca nimic să nu se numere de două ori. Codul e calculat: identificatorul dispozitivului nu se scrie și nu se trimite. Noi nu putem vedea salvarea.</p>
        <p>Ultimele 30 de ture, cu data, scorul, durata și distanța lor, se țin într-o listă pe dispozitiv, la fel și setările. Jocul nu le trimite nicăieri.</p>
        <h3>Game Center</h3>
        <p>E la alegerea ta: cât nu ești conectat, jocul nu trimite nimic acolo. Dacă ești conectat, jocul trimite la Apple scorurile, realizările și cât de plină e fiecare încăpere din școala ta. În clasamente, ceilalți jucători îți văd numele și avatarul din Game Center și scorul. Ultimele liste văzute rămân pe dispozitiv.</p>
        <h3>Monedele cumpărate</h3>
        <p>Plata se face prin Apple. Noi nu primim numele tău, cardul sau alte date de plată. Monedele susțin jocul și nu sunt o donație pentru școală.</p>
        <h3>Cărămizile donate</h3>
        <p>Jocul întreabă scoala.beard-brothers.ro câte cărămizi s-au donat și unde sunt ele în școală. Întrebarea nu spune nimic despre tine sau despre telefon. Ca la orice pagină de pe internet, serverul vede adresa IP de la care vine. Butonul de donat deschide site-ul școlii în browserul tău, iar adresa spune că vii din joc și, uneori, la ce încăpere sau perete zideai. Acolo e valabilă ${link(`${SCHOOL}/ro/legal/confidentialitate`, "politica de confidențialitate a site-ului școlii")}.</p>
        <h3>Ce trimiți altora</h3>
        <p>Când trimiți ceva din joc, alegi tu cui și prin ce aplicație.</p>
        <h3>Microfon, cameră, locație</h3>
        <p>Jocul nu le folosește.</p>
      </section>

      <section id="pagina">
        <h2>Pagina asta</h2>
        <p>Nu are cookie-uri, reclame sau conturi.</p>
        <h3>Găzduirea și numărarea vizitelor</h3>
        <p>Pagina e găzduită de Vercel, care vede adresa IP a browserului, ca la orice pagină. Vizitele le numără Vercel Web Analytics: adresa paginii, ora, de unde ai venit, țara, regiunea și orașul, browserul, sistemul și tipul dispozitivului. Vizitatorii se deosebesc după un cod calculat din cerere, care se aruncă după 24 de ore. ${link(ANALYTICS, "Ce spune Vercel despre asta")}.</p>
        <h3>Numărul de cărămizi donate</h3>
        <p>Browserul tău îl cere direct de la scoala.beard-brothers.ro. Butonul de donat deschide site-ul școlii, iar adresa spune că vii de pe pagina asta.</p>
      </section>

      <section id="pastrare">
        <h2>Cât rămân datele și ce poți șterge</h2>
        <h3>Jocul de pe iPhone și iPad</h3>
        <p>Noi nu păstrăm nimic despre tine din joc. Dacă ștergi jocul, salvarea dispare de pe dispozitiv; copia din iCloud rămâne în contul tău și se întoarce dacă instalezi jocul din nou. Noi nu ajungem la ea, deci nu o putem șterge; dacă ai o întrebare despre ea, <a href="#contact">scrie-ne</a>.</p>
        <p>Scorurile și realizările stau la Apple, în contul tău Game Center, cât timp ai contul Apple. ${link(gameCenter("ro"), "Ce spune Apple despre Game Center")}.</p>
        <h3>Pagina asta</h3>
        <p>Numărăm vizitele ca să știm câți oameni vin și dacă pagina merge bine. Temeiul e interesul legitim. Din numărătoare nu se păstrează nimic din care să putem afla cine ești.</p>
        <p>Dacă ai o cerere sau o nemulțumire, <a href="#contact">scrie-ne</a>. Poți depune și o plângere la autoritatea pentru protecția datelor, ${link(AUTHORITY, "ANSPDCP")}.</p>
      </section>

      <section id="contact">
        <h2>Contact</h2>
        <p>Pentru orice întrebare, ne găsești la ${contact}.</p>
      </section>`,

  en: `
      <p class="lead">The game does not collect data about you. This page counts its visits, without cookies.</p>
      <p>The game Școala de Meserii and the page joaca.beard-brothers.ro are published by ${PUBLISHER}</p>

      <section id="ios">
        <h2>The iPhone and iPad game</h2>
        <p>It has no account, no ads, no usage statistics and no tracking.</p>
        <h3>Your saved game</h3>
        <p>Your progress, bricks, coins, outfits and trophies are written on your phone or tablet and in your own iCloud, so you find them on your other device too. Next to them are the numbers of the Apple transactions that gave you coins and one code for each device, so that nothing is counted twice. The code is calculated: the device's identifier is neither written down nor sent. We cannot see your saved game.</p>
        <p>Your last 30 runs, with their date, score, time and distance, are kept in a list on the device, and so are the settings. The game does not send them anywhere.</p>
        <h3>Game Center</h3>
        <p>It is up to you: while you are not signed in, the game sends nothing there. If you are signed in, the game sends Apple your scores, your achievements and how full each room of your school is. In the leaderboards, other players see your Game Center name and avatar, and your score. The last lists you saw stay on the device.</p>
        <h3>Coins you buy</h3>
        <p>The payment goes through Apple. We do not receive your name, your card or any other payment data. Coins support the game and are not a donation to the school.</p>
        <h3>Donated bricks</h3>
        <p>The game asks scoala.beard-brothers.ro how many bricks have been donated and where they are in the school. The request says nothing about you or your phone. As with any page on the internet, the server sees the IP address it comes from. The donate button opens the school's website in your browser, and the address says that you came from the game and, sometimes, which room or wall you were building. There, ${link(`${SCHOOL}/en/legal/confidentialitate`, "the school website's privacy policy")} applies.</p>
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
        <p>Your browser asks scoala.beard-brothers.ro for it directly. The donate button opens the school's website, and the address says that you came from this page.</p>
      </section>

      <section id="pastrare">
        <h2>How long data stays and what you can delete</h2>
        <h3>The iPhone and iPad game</h3>
        <p>We keep nothing about you from the game. If you delete the game, your saved game disappears from the device; the copy in iCloud stays in your account and comes back if you install the game again. We cannot reach it, so we cannot delete it; if you have a question about it, <a href="#contact">write to us</a>.</p>
        <p>Your scores and achievements stay with Apple, in your Game Center account, for as long as you have your Apple Account. ${link(gameCenter("en"), "What Apple says about Game Center")}.</p>
        <h3>This page</h3>
        <p>We count visits to know how many people come to the page and whether it works. The basis is legitimate interest. Nothing is kept from the count that could tell us who you are.</p>
        <p>If you have a request or a complaint, <a href="#contact">write to us</a>. You can also complain to the Romanian data protection authority, ${link(AUTHORITY, "ANSPDCP")}.</p>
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
