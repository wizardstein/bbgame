import { esc, outside, textPage } from "./parts.js";
import { CONTACT_MAIL, CONTACT_URL, PATHS, PUBLISHER, SCHOOL } from "./site.js";
import { WORDS } from "./words.js";

// Every sentence here was checked against the code of the game and of this page.
// When either starts or stops talking to somebody, this text changes with it.
// What is true only of the iPhone and iPad game stands under its own headings
// (section "ios", and one in "pastrare"), so that Android's can stand beside them.

const link = (url, text) => `<a ${outside(url)}>${esc(text)}</a>`;
const contact = link(CONTACT_URL, CONTACT_URL.replace("https://", ""));
const mail = `<a href="mailto:${CONTACT_MAIL}">${CONTACT_MAIL}</a>`;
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
        <p>Ultimele 30 de jocuri, cel mai lung drum și cel mai bun joc din fiecare dintre ultimele 7 zile, cu data și cifrele lor, se țin într-o listă pe dispozitiv, la fel și setările. Jocul nu le trimite nicăieri singur.</p>
        <h3>Game Center</h3>
        <p>E la alegerea ta: cât nu ești conectat, jocul nu trimite nimic acolo. Dacă ești conectat, jocul trimite la Apple scorurile, timpul pe primii 2, 4, 6, 8 și 10 km, cum ai mers pe primii 2, cel mai lung drum și cât a ținut, realizările și cât de plină e fiecare încăpere din școala ta. În clasamente, ceilalți jucători îți văd numele și avatarul din Game Center, scorul, drumul și timpul. Pe drum, în jocul lor, prietenii tăi pot vedea un alergător cu numele tău, care merge cum ai mers tu în ziua aceea pe primii 2 km. Ultimele liste pe care le-ai văzut, cu numele prietenilor și cifrele lor, rămân pe dispozitivul tău.</p>
        <h3>Monedele cumpărate</h3>
        <p>Plata se face prin Apple. Noi nu primim numele tău, cardul sau alte date de plată. Monedele susțin jocul și nu sunt o donație pentru școală.</p>
        <h3>Cărămizile donate</h3>
        <p>Când deschizi fereastra de donat, jocul întreabă scoala.beard-brothers.ro câte cărămizi s-au donat. Întrebarea nu spune nimic despre tine sau despre telefon. Ca la orice pagină de pe internet, serverul vede adresa IP de la care vine. Butonul de donat deschide site-ul școlii în browserul tău, iar adresa spune că vii din joc și, uneori, la ce încăpere sau perete zideai. Acolo e valabilă ${link(`${SCHOOL}/ro/legal/confidentialitate`, "politica de confidențialitate a site-ului școlii")}.</p>
        <h3>Ce trimiți altora</h3>
        <p>Când trimiți ceva din joc, alegi tu cui și prin ce aplicație.</p>
        <h3>Dacă ne scrii din joc</h3>
        <p>„Trimite feedback” pregătește un email către ${mail} și îl deschide în aplicația ta de email. Jocul nu trimite nimic singur. Dacă raportezi o problemă și lași pornite detaliile tehnice, în email scriu versiunea jocului, modelul și sistemul dispozitivului, mărimea ecranului, limba jocului și a telefonului, ora și fusul orar, dacă ai internet și dacă ai cerut mișcare redusă, cât a durat pornirea jocului, dacă jocul s-a oprit data trecută cât era pe ecran, ultimele ecrane deschise, cifrele ultimului joc, progresul tău, roaba pe care o împingi și cât e de uzată, starea clasamentelor și a salvării și ultimele erori. Le vezi înainte și le poți șterge. Din email aflăm adresa ta și ce ne-ai scris. Le folosim ca să-ți răspundem și să reparăm jocul.</p>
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
        <p>Din joc nu ajunge la noi nimic despre tine, în afară de emailurile pe care ni le trimiți tu. Pe ele le păstrăm cât avem nevoie ca să-ți răspundem și să rezolvăm ce ne-ai scris. Le ștergem mai devreme dacă ne ceri.</p>
        <p>Progresul îl poți șterge din joc: rotița din meniu, apoi „Șterge progresul”. Dispar salvarea de pe dispozitiv, cea din iCloud și lista ultimelor jocuri, la fel și pe celelalte dispozitive cu același iCloud. Rămân setările și numerele tranzacțiilor Apple, ca ce ai cumpărat și nu ai folosit să rămână al tău. Dacă ai folosit Game Center, rămâne pe dispozitiv și o listă cu ce s-a trimis acolo, cu un cod calculat pentru contul tău, ca jocul să nu trimită un scor mai slab peste cel bun, și una cu scorurile vechi care nu ajunseseră încă acolo, ca să nu apară drept ale jocului nou.</p>
        <p>Dacă ștergi doar aplicația, salvarea dispare de pe dispozitiv, iar copia din iCloud rămâne în contul tău și se întoarce dacă instalezi jocul din nou. Noi nu ajungem la ea. Dacă ai o întrebare, <a href="#contact">scrie-ne</a>.</p>
        <p>Scorurile și realizările stau la Apple, în contul tău Game Center, cât timp ai contul Apple. ${link(gameCenter("ro"), "Ce spune Apple despre Game Center")}.</p>
        <h3>Pagina asta</h3>
        <p>Numărăm vizitele ca să știm câți oameni vin și dacă pagina merge bine. Temeiul e interesul legitim. Din numărătoare nu se păstrează nimic din care să putem afla cine ești.</p>
        <p>Dacă ai o cerere sau o nemulțumire, <a href="#contact">scrie-ne</a>. Poți depune și o plângere la autoritatea pentru protecția datelor, ${link(AUTHORITY, "ANSPDCP")}.</p>
      </section>

      <section id="contact">
        <h2>Contact</h2>
        <p>Pentru orice întrebare, scrie-ne la ${mail}. Ne găsești și pe ${contact}.</p>
      </section>`,

  en: `
      <p class="lead">The game does not collect data about you. This page counts its visits, without cookies.</p>
      <p>The game Școala de Meserii and the page joaca.beard-brothers.ro are published by ${PUBLISHER}</p>

      <section id="ios">
        <h2>The iPhone and iPad game</h2>
        <p>It has no account, no ads, no usage statistics and no tracking.</p>
        <h3>Your saved game</h3>
        <p>Your progress, bricks, coins, outfits and trophies are written on your phone or tablet and in your own iCloud, so you find them on your other device too. Next to them are the numbers of the Apple transactions that gave you coins and one code for each device, so that nothing is counted twice. The code is calculated: the device's identifier is neither written down nor sent. We cannot see your saved game.</p>
        <p>Your last 30 runs, your longest one and the best one of each of the last 7 days, with their date and figures, are kept in a list on the device, and so are the settings. The game does not send them anywhere on its own.</p>
        <h3>Game Center</h3>
        <p>It is up to you: while you are not signed in, the game sends nothing there. If you are signed in, the game sends Apple your scores, your time over the first 2, 4, 6, 8 and 10 km, how you ran over the first 2, your longest run and how long it took, your achievements and how full each room of your school is. In the leaderboards, other players see your Game Center name and avatar, your score, your distance and your time. On the road, in their game, your friends may see a runner with your name, who moves as you did that day over the first 2 km. The last lists you saw, with your friends' names and figures, stay on your device.</p>
        <h3>Coins you buy</h3>
        <p>The payment goes through Apple. We do not receive your name, your card or any other payment data. Coins support the game and are not a donation to the school.</p>
        <h3>Donated bricks</h3>
        <p>When you open the donation window, the game asks scoala.beard-brothers.ro how many bricks have been donated. The request says nothing about you or your phone. As with any page on the internet, the server sees the IP address it comes from. The donate button opens the school's website in your browser, and the address says that you came from the game and, sometimes, which room or wall you were building. There, ${link(`${SCHOOL}/en/legal/confidentialitate`, "the school website's privacy policy")} applies.</p>
        <h3>What you send to others</h3>
        <p>When you send something from the game, you choose who gets it and through which app.</p>
        <h3>If you write to us from the game</h3>
        <p>“Send feedback” prepares an email to ${mail} and opens it in your email app. The game sends nothing on its own. If you report a problem and leave the technical details on, the email contains the game version, the device model and system, the screen size, the language of the game and of your phone, the time and time zone, whether you are online and whether you asked for reduced motion, how long the game took to start, whether the game stopped last time while it was on screen, the latest screens you opened, the figures of your last run, your progress, the wheelbarrow you push and how worn it is, the state of the leaderboards and of the saved game, and the latest errors. You see them first and can delete them. From the email we learn your address and what you wrote. We use them to answer you and to fix the game.</p>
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
        <p>Nothing about you reaches us from the game, except the emails you send us yourself. We keep those for as long as we need to answer you and to solve what you wrote about. We delete them sooner if you ask.</p>
        <p>You can delete your progress in the game: the gear in the menu, then “Delete progress”. The saved game on the device, the one in iCloud and the list of your last runs disappear, also on your other devices with the same iCloud. The settings and the numbers of the Apple transactions stay, so that what you bought and have not used stays yours. If you have used Game Center, a list of what was sent there also stays on the device, with a code calculated for your account, so that the game does not send a weaker score over the good one, and one of the old scores that had not reached it yet, so that they do not appear as scores of the new game.</p>
        <p>If you only delete the app, your saved game disappears from the device, while the copy in iCloud stays in your account and comes back if you install the game again. We cannot reach it. If you have a question, <a href="#contact">write to us</a>.</p>
        <p>Your scores and achievements stay with Apple, in your Game Center account, for as long as you have your Apple Account. ${link(gameCenter("en"), "What Apple says about Game Center")}.</p>
        <h3>This page</h3>
        <p>We count visits to know how many people come to the page and whether it works. The basis is legitimate interest. Nothing is kept from the count that could tell us who you are.</p>
        <p>If you have a request or a complaint, <a href="#contact">write to us</a>. You can also complain to the Romanian data protection authority, ${link(AUTHORITY, "ANSPDCP")}.</p>
      </section>

      <section id="contact">
        <h2>Contact</h2>
        <p>For any question, write to us at ${mail}. You can also find us at ${contact}.</p>
      </section>`,
};

export function privacy(lang) {
  return textPage({ lang, kind: "privacy", text: `${TEXT[lang]}\n      <p class="date">${WORDS[lang].privacy.date}</p>` });
}
