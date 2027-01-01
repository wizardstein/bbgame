import { esc, outside, textPage } from "./parts.js";
import { CONTACT_MAIL, CONTACT_URL, PATHS, PUBLISHER, SCHOOL } from "./site.js";

// The support address of the game's listing in both stores. What the game does is said
// as its own code does it: when a button is renamed or moved there, it changes here too.
// What is true only of the iPhone and iPad game says so, so that Android's can stand beside it.

const link = (url, text) => `<a ${outside(url)}>${esc(text)}</a>`;
const mail = `<a href="mailto:${CONTACT_MAIL}">${CONTACT_MAIL}</a>`;
const contact = link(CONTACT_URL, CONTACT_URL.replace("https://", ""));
const REFUND = link("https://reportaproblem.apple.com", "reportaproblem.apple.com");

const TEXT = {
  ro: `
      <p class="lead">Ai o întrebare sau ceva nu merge? Scrie-ne la ${mail}.</p>
      <p>Poți scrie și direct din joc: rotița din meniu, apoi „Trimite feedback”. Spune-ne ce s-a întâmplat și ce telefon sau tabletă ai. Dacă ai o captură de ecran, atașeaz-o.</p>

      <section id="progres">
        <h2>Progresul</h2>
        <h3>Am alt telefon. Unde e școala mea?</h3>
        <p>Pe iPhone și iPad, progresul se ține și în iCloud-ul tău. Pe un dispozitiv cu același iCloud, jocul îl aduce singur. E nevoie de internet și de iCloud pornit.</p>
        <h3>Vreau să o iau de la capăt</h3>
        <p>Apasă rotița din meniu, apoi „Șterge progresul”. Se șterge pe toate dispozitivele cu același iCloud și nu se poate anula. Ce ai cumpărat și nu ai folosit rămâne.</p>
      </section>

      <section id="monede">
        <h2>Monedele cumpărate</h2>
        <h3>Am plătit și monedele nu au venit</h3>
        <p>Nu cumpăra din nou. Monedele vin singure, imediat ce plata e confirmată. Dacă lipsesc și după ce închizi și deschizi jocul cu internetul pornit, scrie-ne.</p>
        <h3>Vreau banii înapoi</h3>
        <p>Pentru cumpărăturile de pe iPhone și iPad, banii îi dă înapoi Apple. Cererea se face la ${REFUND}.</p>
      </section>

      <section id="clasament">
        <h2>Clasamentul</h2>
        <h3>Nu îmi văd prietenii</h3>
        <p>Pe iPhone și iPad, scorurile prietenilor vin prin Game Center. Conectează-te din aplicația Configurări, la Game Center. Apar prietenii care au jucat și ei.</p>
      </section>

      <section id="limba">
        <h2>Limba</h2>
        <h3>Vreau jocul în altă limbă</h3>
        <p>Jocul e în română și în engleză. Limba se schimbă din rotița din meniu.</p>
      </section>

      <section id="donatii">
        <h2>Donațiile</h2>
        <h3>Cum donez o cărămidă adevărată?</h3>
        <p>Pe ${link(`${SCHOOL}/ro`, "site-ul școlii")}. Donația o strânge Asociația Beard Brothers. Monedele din joc susțin jocul și nu sunt o donație pentru școală.</p>
      </section>

      <section id="date">
        <h2>Datele tale</h2>
        <p>Ce folosește jocul și ce poți șterge scrie la <a href="${PATHS.privacy.ro}">Confidențialitate</a>.</p>
        <p>Jocul e publicat de ${PUBLISHER} Ne găsești și pe ${contact}.</p>
      </section>`,

  en: `
      <p class="lead">Do you have a question, or is something not working? Write to us at ${mail}.</p>
      <p>You can also write from the game: the gear in the menu, then “Send feedback”. Tell us what happened and which phone or tablet you have. If you have a screenshot, attach it.</p>

      <section id="progres">
        <h2>Progress</h2>
        <h3>I have another phone. Where is my school?</h3>
        <p>On iPhone and iPad, your progress is also kept in your own iCloud. On a device with the same iCloud, the game brings it over by itself. You need internet, and iCloud turned on.</p>
        <h3>I want to start over</h3>
        <p>Tap the gear in the menu, then “Delete progress”. It is deleted on all devices with the same iCloud and cannot be undone. What you bought and have not used stays.</p>
      </section>

      <section id="monede">
        <h2>Coins you buy</h2>
        <h3>I paid and the coins did not arrive</h3>
        <p>Do not buy again. The coins come on their own as soon as the payment is confirmed. If they are still missing after you close and reopen the game with the internet on, write to us.</p>
        <h3>I want a refund</h3>
        <p>For purchases made on iPhone and iPad, refunds come from Apple. You can ask for one at ${REFUND}.</p>
      </section>

      <section id="clasament">
        <h2>The leaderboard</h2>
        <h3>I cannot see my friends</h3>
        <p>On iPhone and iPad, friends' scores come through Game Center. Sign in from the Settings app, under Game Center. You will see the friends who have played too.</p>
      </section>

      <section id="limba">
        <h2>Language</h2>
        <h3>I want the game in another language</h3>
        <p>The game speaks Romanian and English. You can change the language from the gear in the menu.</p>
      </section>

      <section id="donatii">
        <h2>Donations</h2>
        <h3>How do I donate a real brick?</h3>
        <p>On ${link(`${SCHOOL}/en`, "the school's website")}. Donations are collected by the Beard Brothers Association. Coins in the game support the game and are not a donation to the school.</p>
      </section>

      <section id="date">
        <h2>Your data</h2>
        <p>What the game uses and what you can delete is written under <a href="${PATHS.privacy.en}">Privacy</a>.</p>
        <p>The game is published by ${PUBLISHER} You can also find us at ${contact}.</p>
      </section>`,
};

export function support(lang) {
  return textPage({ lang, kind: "support", text: TEXT[lang] });
}
