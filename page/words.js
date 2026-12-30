// Every word on the page, in both languages. Same keys, same order.
// Three rules: the bricks in the game are play and a real one is something else;
// nothing here says that playing or buying coins helps the school; nothing says
// the game is for children or that it is official.

export const WORDS = {
  ro: {
    home: {
      title: "Școala de Meserii",
      what: "Prinzi cărămizi cu roaba, le arunci la zid și ridici cu ele o școală întreagă.",
      soon: "În curând în App Store.",
      store: "Descarcă din App\u00a0Store",
      scan: "Scanează cu telefonul",
      next: "Urmează și Google\u00a0Play.",
      together: "în asociere cu",
      other: "English",
      film: "Film din joc: roaba prinde cărămizi pe drum, zidul unei încăperi se umple cărămidă cu cărămidă, apoi școala e gata și primește trofeul de diamant.",
      play: "Pornește filmul",
      pause: "Oprește filmul",
      scene: "Un zidar cu barbă și cască albă împinge o roabă plină cu cărămizi pe drumul din sat.",
      card: "Zidarul cu barbă din joc, cu roaba plină, sub titlul Școala de Meserii",
      how: "Cum se joacă",
      steps: [
        {
          name: "Prinzi cărămizi",
          text: "Împingi roaba prin sat și ocolești <span>„Birocrație”</span>, <span>„Merge și-așa”</span> și <span>„Las' pe mâine”</span>. La zid, atingi ecranul și arunci tot.",
          alt: "În joc: zidarul aruncă la zid cărămizile din roabă și primește „Perfect!”, plus 100.",
        },
        {
          name: "Zidești școala",
          text: "12.520 de cărămizi, 65 de pereți, 15 încăperi. Ții apăsat și zidul crește.",
          alt: "În joc: cărămizile zboară spre un perete aproape gata, în jurul unei ferestre.",
        },
        {
          name: "Câștigi trofee",
          text: "Câte unul pentru fiecare școală terminată: bronz, argint, aur, diamant. La a doua școală, drumul se face mai iute.",
          alt: "În joc: cele patru trofee, de bronz, de argint, de aur și de diamant.",
        },
      ],
      real: "Școala adevărată",
      realText: "Beard Brothers ridică la Florești o școală de meserii, din donații.",
      realApart: "Cărămizile din joc sunt joacă. Una adevărată costă 50\u00a0de\u00a0lei și rămâne în școală.",
      donate: "Donează o cărămidă reală",
      // {n} = how many were donated, {total} = the goal, {each} = how many real bricks one drawn brick stands for
      counter: {
        one: "{n} cărămidă donată",
        few: "{n} cărămizi donate",
        other: "{n} de cărămizi donate",
      },
      wall: "O cărămidă din desen ține loc de {each} adevărate. Ținta e {total}.",
      old: "Până atunci, joacă varianta din browser",
      oldLater: "Joacă și varianta din browser",
      oldText: "Tot cu roaba, tot după cărămizi. Merge pe telefon și pe calculator, fără instalare.",
      oldPlay: "Joacă în browser",
      oldAlt: "Varianta din browser: roaba prinde cărămizi care cad pe drum.",
    },
    foot: { privacy: "Confidențialitate", contact: "Contact", publisher: "Publicat de", home: "Pagina jocului" },
    privacy: {
      title: "Confidențialitate",
      description: "Ce date folosesc jocul Școala de Meserii și pagina lui.",
      date: "Ultima schimbare: 30 decembrie 2026",
    },
  },

  en: {
    home: {
      title: "Școala de Meserii",
      what: "Catch bricks, throw them at the walls and build a whole school with them.",
      soon: "Coming soon to the App Store.",
      store: "Download on the App\u00a0Store",
      scan: "Scan with your phone",
      next: "Google\u00a0Play is next.",
      together: "in association with",
      other: "Română",
      film: "Film from the game: the wheelbarrow catches bricks on the road, the wall of a room fills up brick by brick, then the school is finished and gets its diamond trophy.",
      play: "Play the film",
      pause: "Pause the film",
      scene: "A bearded bricklayer in a white hard hat pushes a wheelbarrow full of bricks down the village road.",
      card: "The bearded bricklayer from the game with his full wheelbarrow, under the title Școala de Meserii",
      how: "How to play",
      steps: [
        {
          name: "Catch bricks",
          text: "Push your wheelbarrow through the village and steer around <span>“Red tape”</span>, <span>“Good enough”</span> and “Maybe tomorrow”. At a wall, tap and throw the lot.",
          alt: "In the game: the bricklayer throws the bricks from his wheelbarrow at a wall and gets “Perfect!”, plus 100.",
        },
        {
          name: "Build the school",
          text: "12,520 bricks, 65 walls, 15 rooms. Hold the button and the wall grows.",
          alt: "In the game: bricks fly towards a wall that is almost done, around a window.",
        },
        {
          name: "Win trophies",
          text: "One for every school you finish: bronze, silver, gold, diamond. With the second school, the road gets faster.",
          alt: "In the game: the four trophies, in bronze, silver, gold and diamond.",
        },
      ],
      real: "The real school",
      realText: "Beard Brothers is building a trade school in Florești, Romania, from donations.",
      realApart: "The bricks in the game are just for fun. A real one costs 50\u00a0lei and stays in the school.",
      donate: "Donate a real brick",
      counter: { one: "{n} brick donated", few: "{n} bricks donated", other: "{n} bricks donated" },
      wall: "One brick in the drawing stands for {each} real ones. The goal is {total}.",
      old: "Until then, play the browser version",
      oldLater: "There is a browser version too",
      oldText: "Same wheelbarrow, same hunt for bricks. It runs on phones and computers, with nothing to install. It opens in Romanian: tap EN for English.",
      oldPlay: "Play in the browser",
      oldAlt: "The browser version: the wheelbarrow catches bricks falling onto the road.",
    },
    foot: { privacy: "Privacy", contact: "Contact", publisher: "Published by", home: "The game's page" },
    privacy: {
      title: "Privacy",
      description: "What data the game Școala de Meserii and its page use.",
      date: "Last changed: 30 December 2026",
    },
  },
};

export const otherLang = (lang) => (lang === "ro" ? "en" : "ro");
